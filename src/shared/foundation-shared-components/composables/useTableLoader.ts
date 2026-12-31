import { watch, type Ref } from "vue";
import _ from "lodash";

import type { BlockRange, TableSlice } from "./useTableBlocks";
import type { useTableBlocks } from "./useTableBlocks";

/** Ce que rend une demande de lignes : la liste de l'instance de `getMany` qui l'a reçue, et si cette instance charge. */
export interface TableResponse<T> {
  entities: Ref<T[]>;
  fetching: Ref<boolean>;
}

/** Demande des lignes à une instance du composable de la liste. Moins de lignes que `take` : la liste s'arrête là. */
export type TableGetMany<T> = (slice: TableSlice) => Promise<TableResponse<T>>;

/**
 * Charge les lignes d'une liste (`useServerTable`) avec le `getMany` de son composable, une requête à la fois. Elle
 * demande tous les blocs qui manquent autour des lignes visibles.
 * @param blocks où ranger les lignes reçues
 */
export const useTableLoader = <T extends { id: string }>(
  getMany: TableGetMany<T>,
  blocks: ReturnType<typeof useTableBlocks<T>>,
  blockSize: number
) => {
  // Les blocs des lignes visibles.
  let visible: BlockRange = { first: 0, last: 0 };
  // La requête en cours : les blocs qu'elle demande, et la fin de leur chargement.
  let current: { blocks: BlockRange; done: Promise<void> } | null = null;
  // Après un échec, rien n'est plus demandé en avance avant la prochaine réponse : ce serait à chaque ligne défilée.
  let isFailing = false;

  const isVisible = (block: number): boolean => block >= visible.first && block <= visible.last;

  // Les blocs utiles : ceux des lignes visibles, celui d'avant et celui d'après.
  const useful = (): BlockRange => ({ first: visible.first - 1, last: visible.last + 1 });

  const isUseful = (block: number): boolean => block >= visible.first - 1 && block <= visible.last + 1;

  const isMissing = (block: number): boolean => {
    const canAsk = isVisible(block) || !isFailing;
    return canAsk && isUseful(block) && blocks.exists(block) && !blocks.has(block);
  };

  const areVisibleReceived = (): boolean => _.range(visible.first, visible.last + 1).every(blocks.has);

  // Les prochains blocs à demander : le premier qui manque, les visibles d'abord, et ceux qui manquent juste à côté.
  const nextBlocks = (): BlockRange | null => {
    const first = [..._.range(visible.first, visible.last + 1), visible.last + 1, visible.first - 1].find(isMissing);
    if (first == null) {
      return null;
    }
    const next = { first, last: first };
    while (isMissing(next.first - 1)) {
      next.first--;
    }
    while (isMissing(next.last + 1)) {
      next.last++;
    }
    return next;
  };

  const untilIdle = (fetching: Ref<boolean>) => new Promise<void>((resolve) => {
    const stop = watch(fetching, (isFetching) => {
      if (!isFetching) {
        stop();
        resolve();
      }
    });
  });

  const fetchBlocks = async (requested: BlockRange): Promise<void> => {
    const slice = { skip: requested.first * blockSize, take: (requested.last - requested.first + 1) * blockSize };
    const isCurrent = () => current?.blocks === requested;
    try {
      const { entities, fetching } = await getMany(slice);
      // Remplacée par une demande plus récente : ses lignes ne sont pas celles-ci.
      if (!isCurrent()) {
        return;
      }
      // Le composable charge encore : il a relancé une demande lui-même (« reset »), ou une plus ancienne n'est pas finie.
      // On ne sait pas de laquelle sont ses lignes : on attend qu'il ait fini, et la boucle redemande celles-ci.
      if (fetching.value) {
        await untilIdle(fetching);
        return;
      }
      isFailing = false;
      blocks.store(slice, entities, useful());
    }
    catch (error) {
      if (isCurrent()) {
        isFailing = true;
      }
      throw error;
    }
    finally {
      if (isCurrent()) {
        current = null;
      }
    }
  };

  // La requête en cours vaut d'être attendue si elle apporte des lignes visibles, ou si aucune ne manque.
  const isWorthWaiting = ({ first, last }: BlockRange): boolean => {
    const requested = _.range(first, last + 1);
    return requested.some(isVisible) || (areVisibleReceived() && requested.some(isUseful));
  };

  // Demande les prochains blocs. Rend `false` quand il n'en manque plus.
  const loadNext = async (): Promise<boolean> => {
    if (current != null && isWorthWaiting(current.blocks)) {
      // Son échec est signalé à qui l'a envoyée.
      await current.done.catch(_.noop);
      return true;
    }
    const next = nextBlocks();
    if (next == null) {
      return false;
    }
    current = { blocks: next, done: fetchBlocks(next) };
    await current.done;
    return true;
  };

  // Change les blocs visibles. Rend `true` s'ils sont tous reçus.
  const show = (first: number, last: number): boolean => {
    visible = { first, last };
    return areVisibleReceived();
  };

  const reset = () => {
    visible = { first: 0, last: 0 };
    current = null;
    isFailing = false;
  };

  return {
    show,
    loadNext,
    reset
  };
};
