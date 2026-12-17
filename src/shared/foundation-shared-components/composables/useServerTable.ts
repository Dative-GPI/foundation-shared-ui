import { computed, onScopeDispose, type Ref } from "vue";

import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { useDebounce } from "./useDebounce";
import { useTableBlocks, type TableBlocksOptions } from "./useTableBlocks";
import { useTableLoader, type TableGetMany } from "./useTableLoader";

/** Le `fetch` du composable qui compte les lignes de la liste (`countMany`). */
export type TableCountMany = () => Promise<Ref<number | null>>;

export interface ServerTableOptions extends TableBlocksOptions {
  /** Pause du défilement, en ms, avant de demander des lignes qu'il a dépassées. */
  scrollDebounce: number;
}

const DEFAULT_OPTIONS: ServerTableOptions = { blockSize: 100, maxBlocks: 20, scrollDebounce: 150 };

/**
 * Ce qu'une liste donne à sa table (`FSVirtualTableUI`) quand le serveur lui envoie ses lignes au fil du défilement. Rend
 * les mêmes valeurs que `useClientTable` : une liste a le même template dans les deux modes.
 *
 * - `load` : demande les premières lignes et leur nombre, et oublie les lignes déjà reçues ;
 * - `items` : une entrée par ligne de la liste, `null` tant qu'elle n'est pas reçue ;
 * - `loading` : aucune réponse n'est encore arrivée ;
 * - `onUpdateRange` : demande les lignes visibles qui manquent, et celles d'avant et d'après, pour qu'elles soient là avant
 *   qu'on les atteigne. Tant que les lignes visibles sont reçues, la demande part tout de suite. Quand le défilement les a
 *   dépassées (barre tirée, saut), elle attend qu'il marque une pause : ce qu'il ne fait que traverser n'est pas demandé.
 *   Des lignes dont la requête échoue seront redemandées quand elles seront visibles.
 * @param getMany charge des lignes : celui du composable de la liste (`useDeviceOrganisations`…)
 * @param fetching ce composable attend une réponse
 * @param countMany compte les lignes : le `fetch` d'un autre composable (`useDeviceOrganisationsCount`…)
 * @param options par défaut, des blocs de 100 lignes, 20 blocs en mémoire et une pause de 150 ms
 */
export const useServerTable = <T extends { id: string }>(
  getMany: TableGetMany<T>,
  fetching: Ref<boolean>,
  countMany: TableCountMany,
  options: Partial<ServerTableOptions> = {}
) => {
  const { blockSize, maxBlocks, scrollDebounce } = { ...DEFAULT_OPTIONS, ...options };

  const blocks = useTableBlocks<T>({ blockSize, maxBlocks });
  const { show, loadNext, reset } = useTableLoader(getMany, fetching, blocks, blockSize);
  const { debounce, cancel } = useDebounce();

  // Le numéro du dernier défilement et celui du dernier chargement : eux seuls vont au bout.
  let lastScroll = 0;
  let lastLoad = 0;

  const loading = computed((): boolean => blocks.total.value == null && blocks.items.value.length === 0);

  const loadTotal = async (): Promise<void> => {
    const load = ++lastLoad;
    const count = await countMany();
    if (load === lastLoad && count.value != null) {
      blocks.setTotal(count.value);
    }
  };

  const load = async (): Promise<void> => {
    blocks.clear();
    reset();
    await Promise.all([loadNext(), loadTotal()]);
  };

  // Arrête le défilement précédent : sa pause, et ce qu'il continuait à charger.
  const stop = () => {
    cancel();
    lastScroll++;
  };

  const onUpdateRange = async ({ first, end }: VirtualRange): Promise<void> => {
    stop();
    // Avant la première réponse, ou sans ligne visible (une table hors de l'écran), il n'y a rien à demander.
    if (loading.value || first >= end) {
      return;
    }
    const scroll = lastScroll;
    const areVisibleReceived = show(blocks.blockOf(first), blocks.blockOf(end - 1));
    if (!areVisibleReceived) {
      await new Promise<void>(resolve => debounce(resolve, scrollDebounce));
    }
    let isLoading = true;
    while (isLoading && scroll === lastScroll) {
      isLoading = await loadNext();
    }
  };

  onScopeDispose(stop);

  return {
    items: blocks.items,
    loading,
    load,
    onUpdateRange
  };
};
