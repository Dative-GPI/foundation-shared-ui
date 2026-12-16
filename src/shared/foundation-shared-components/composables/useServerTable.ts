import { computed, onScopeDispose, ref, shallowRef } from "vue";
import _ from "lodash";

import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { useDebounce } from "./useDebounce";

/** Un bloc demandé au serveur : `take` lignes à partir de `skip`, et le total si `count`. */
export interface TableBlockQuery {
  skip: number;
  take: number;
  count: boolean;
}

/** Les lignes d'un bloc, et le nombre total de lignes s'il était demandé. */
export interface TableBlock<T> {
  items: T[];
  total: number | null;
}

export interface ServerTableOptions {
  /** Nombre de lignes par bloc (défaut 100). */
  blockSize: number;
  /** Pause du défilement, en ms, avant de demander des lignes qu'il a dépassées (défaut 150). */
  scrollDebounce: number;
}

/**
 * Ce qu'une liste donne à sa table (`FSVirtualTableUI`) quand le serveur lui envoie ses lignes par blocs. Rend les
 * mêmes valeurs que `useClientTable` : une liste a le même template dans les deux modes.
 *
 * - `load` : demande le premier bloc et le total, et oublie les blocs déjà reçus ;
 * - `items` : une entrée par ligne du total, `null` tant que son bloc n'est pas reçu ;
 * - `loading` : le total n'est pas encore connu ;
 * - `onUpdateRange` : demande les blocs des lignes visibles, et le bloc d'avant et celui d'après, pour que leurs lignes
 *   soient là avant qu'on les atteigne. Tant que les lignes visibles sont reçues, la demande part tout de suite. Quand le
 *   défilement les a dépassées (barre tirée, saut), elle attend qu'il marque une pause : les blocs qu'il ne fait que
 *   traverser ne sont pas demandés. Un bloc dont la requête échoue sera redemandé quand ses lignes seront visibles.
 * @param getBlock demande un bloc au serveur
 */
export const useServerTable = <T>(
  getBlock: (query: TableBlockQuery) => Promise<TableBlock<T>>,
  options: Partial<ServerTableOptions> = {}
) => {
  const blockSize = options.blockSize ?? 100;
  const scrollDebounce = options.scrollDebounce ?? 150;

  const { debounce, cancel } = useDebounce();

  const total = ref<number | null>(null);
  // Les lignes reçues, par numéro de bloc. Chaque réponse donne une nouvelle Map : les entités ne sont pas réactives.
  const blocks = shallowRef(new Map<number, T[]>());

  // Les numéros des blocs demandés et pas reçus : en attente de leur réponse, ou en échec. `load` repart d'un objet neuf :
  // la réponse à une demande faite avant lui n'appartient plus aux demandes en cours, et est ignorée.
  let requested = { pending: new Set<number>(), failed: new Set<number>() };

  const items = computed((): (T | null)[] => {
    const rows = new Array<T | null>(total.value ?? 0).fill(null);
    for (const [block, blockItems] of blocks.value) {
      for (let index = 0; index < blockItems.length; index++) {
        rows[block * blockSize + index] = blockItems[index];
      }
    }
    return rows;
  });

  const loading = computed((): boolean => total.value == null);

  const isReceived = (block: number): boolean => blocks.value.has(block);

  const isMissing = (block: number): boolean => {
    const exists = block >= 0 && block * blockSize < (total.value ?? 0);
    return exists && !isReceived(block) && !requested.pending.has(block);
  };

  const loadBlock = async (block: number, count: boolean): Promise<void> => {
    const { pending, failed } = requested;
    pending.add(block);
    try {
      const response = await getBlock({ skip: block * blockSize, take: blockSize, count });
      if (pending !== requested.pending) {
        return;
      }
      blocks.value = new Map(blocks.value).set(block, response.items);
      total.value = response.total ?? total.value;
    }
    catch (error) {
      failed.add(block);
      throw error;
    }
    finally {
      pending.delete(block);
    }
  };

  const load = async (): Promise<void> => {
    cancel();
    requested = { pending: new Set(), failed: new Set() };
    blocks.value = new Map();
    total.value = null;
    await loadBlock(0, true);
  };

  const onUpdateRange = async ({ first, end }: VirtualRange): Promise<void> => {
    // Ce défilement remplace celui qui attendait une pause, dont les blocs ne seront jamais demandés.
    cancel();
    // Avant la première réponse, ou sans ligne visible (une table hors de l'écran), il n'y a rien à demander.
    if (total.value == null || first >= end) {
      return;
    }
    const firstBlock = Math.floor(first / blockSize);
    const lastBlock = Math.floor((end - 1) / blockSize);
    const visibleBlocks = _.range(firstBlock, lastBlock + 1);
    if (!visibleBlocks.every(isReceived)) {
      await new Promise<void>(resolve => debounce(resolve, scrollDebounce));
    }
    // Les lignes visibles d'abord. Un bloc en échec n'est plus demandé en avance : il le serait à chaque ligne défilée.
    const blocksAround = [lastBlock + 1, firstBlock - 1].filter(block => !requested.failed.has(block));
    const missingBlocks = [...visibleBlocks, ...blocksAround].filter(isMissing);
    await Promise.all(missingBlocks.map(block => loadBlock(block, false)));
  };

  // Une liste fermée pendant la pause ne demande plus rien.
  onScopeDispose(cancel);

  return {
    items,
    loading,
    load,
    onUpdateRange
  };
};
