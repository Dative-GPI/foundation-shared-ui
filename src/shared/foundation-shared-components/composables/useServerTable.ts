import _ from "lodash";
import { computed, onScopeDispose, ref, shallowRef, watch, type Ref } from "vue";

import type { FSDataTableColumn, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";
import { collatedSort } from "@dative-gpi/foundation-shared-components/utils/sort";
import { columnValue, SELECT_ALL_LIMIT } from "@dative-gpi/foundation-shared-components/utils/tables";

import { useDebounce } from "./useDebounce";
import { useTableBlocks, type TableBlocksOptions, type TableSlice } from "./useTableBlocks";
import { useTableFilters, type TableColumnFilters, type TableFilters } from "./useTableFilters";
import { useTableLoader } from "./useTableLoader";

/** Ce que le serveur reçoit pour compter les lignes : la recherche, et les filtres de la liste (`toFilters`). */
export interface TableCriteria {
  search?: string | null;
}

/**
 * Ce qu'il reçoit pour un bloc : en plus, le tri et les lignes voulues. Les noms sont ceux de l'API prévue. Le tri est
 * une liste de colonnes, le groupe d'abord, avec le sens de chacune dans le même ordre (D36).
 */
export interface TableQuery extends TableCriteria, TableSlice {
  sortBy?: string[] | null;
  sortDesc?: boolean[] | null;
}

/** Le `getMany` du composable de la liste (`useDeviceOrganisations`…). */
export type ServerTableGetMany<T> = (query: TableQuery) => Promise<Ref<T[]>>;

/** Le composable de la liste (`useDeviceOrganisations`…) : chaque appel donne une instance de `getMany`, avec sa liste. */
export type ServerTableComposable<T> = () => { getMany: ServerTableGetMany<T>, fetching: Ref<boolean>, entities: Ref<T[]> };

/** Le `fetch` du composable qui compte les lignes de la liste (`countMany`). */
export type TableCountMany = (criteria: TableCriteria) => Promise<Ref<number | null>>;

export interface ServerTableOptions extends TableBlocksOptions {
  /** Pause du défilement, en ms, avant de demander des lignes qu'il a dépassées. */
  scrollDebounce: number;
  /** Pause de la frappe, en ms, avant d'envoyer une recherche. */
  searchDebounce: number;
  /**
   * Les filtres de l'API : ceux que le parent passe à la liste, et les valeurs que gardent les filtres des colonnes
   * (`({ modelLabel }) => ({ modelsIds: modelLabel })`). Ce que tape l'utilisateur gagne sur leur recherche (`search`).
   */
  toFilters: (filters: TableColumnFilters) => object;
}

const DEFAULT_OPTIONS: ServerTableOptions = { blockSize: 100, maxBlocks: 20, scrollDebounce: 150, searchDebounce: 1000, toFilters: () => ({}) };

/**
 * Ce qu'une liste donne à sa table (`FSVirtualTableUI`) quand le serveur lui envoie ses lignes au fil du défilement : le
 * serveur cherche, filtre, trie et compte. Rend les mêmes valeurs que `useClientTable` : une liste a le même template
 * dans les deux modes.
 *
 * - `load` : demande les premières lignes et leur nombre ;
 * - `items` : une entrée par ligne de la liste, `null` tant qu'elle n'est pas reçue. Pendant un chargement, l'ancienne
 *   liste reste affichée, figée, jusqu'aux premières lignes de la nouvelle ;
 * - `loading` : la liste attend les premières lignes d'un chargement ;
 * - `search`, `filters`, `sortBy`, `groupBy` : ce que la table affiche ;
 * - `onUpdateSearch`, `onUpdateFilters`, `onUpdateSortBy` : l'utilisateur a changé la recherche, les filtres ou le tri.
 *   La liste demande les premières lignes, et leur nombre si la recherche ou les filtres ont changé : le tri ne le change
 *   pas. Une recherche part quand la frappe marque une pause. Avant `load`, rien ne part : la liste attend la
 *   configuration de la table, qui donne le tri enregistré (D37) ;
 * - `onUpdateGroupBy` : la liste se groupe par une colonne, ou plus. Le serveur trie d'abord par groupe, puis selon le tri
 *   de l'utilisateur (D19, D36) ;
 * - `onUpdateRange` : demande les lignes visibles qui manquent, et celles d'avant et d'après, pour qu'elles soient là avant
 *   qu'on les atteigne. Tant que les lignes visibles sont reçues, la demande part tout de suite. Quand le défilement les a
 *   dépassées (barre tirée, saut), elle attend qu'il marque une pause : ce qu'il ne fait que traverser n'est pas demandé.
 *   Des lignes dont la requête échoue seront redemandées quand elles seront visibles ;
 * - `selectAll` : les `id` des lignes que sélectionne « Tout sélectionner » (`select:all` de la table), toutes celles de
 *   la liste. Il demande d'abord celles qui manquent : la table ne le propose que jusqu'à 500 lignes (`SELECT_ALL_LIMIT`),
 *   que le serveur rend en une requête. Une recherche, un filtre ou un tri changés entre-temps attendent qu'il ait fini :
 *   il sélectionne la liste affichée quand on l'a coché.
 *
 * Chaque bloc gardé a sa propre instance du composable de la liste, que les notifications de Bones tiennent à jour : une
 * entité modifiée change, une entité retirée disparaît, une entité ajoutée apparaît. Les lignes reçues sont retriées
 * entre elles dans l'ordre du serveur (`collatedSort`) : une entité modifiée ou ajoutée y prend son rang. Bones ne
 * vérifie pas la recherche ni les filtres : une entité ajoutée qui n'y correspond pas reste jusqu'au prochain
 * chargement. Les instances sont créées au départ, une de plus que de blocs gardés, et servent tour à tour.
 * @param useGetMany le composable qui charge les lignes de la liste (`useDeviceOrganisations`…)
 * @param countMany compte les lignes : le `fetch` d'un autre composable (`useDeviceOrganisationsCount`…)
 * @param headers les colonnes de la table : les valeurs d'un filtre viennent de leurs `fixedFilters`
 * @param options par défaut, des blocs de 100 lignes, 20 blocs en mémoire, une pause de 150 ms pour le défilement et de
 * 1 000 ms pour la frappe, et aucun filtre de colonne envoyé
 */
export const useServerTable = <T extends { id: string }>(
  useGetMany: ServerTableComposable<T>,
  countMany: TableCountMany,
  headers: () => FSDataTableColumn[],
  options: Partial<ServerTableOptions> = {}
) => {
  const { blockSize, maxBlocks, scrollDebounce, searchDebounce, toFilters } = { ...DEFAULT_OPTIONS, ...options };

  const search = ref<string | null>(null);
  const sortBy = ref<FSDataTableOrder | null>(null);
  const groupBy = ref<FSDataTableOrder | null>(null);

  const { filters, shown, setFilters } = useTableFilters(headers);

  const criteriaOf = (): TableCriteria => {
    const criteria: TableCriteria = toFilters(shown.value);
    return { ...criteria, search: search.value || criteria.search || null };
  };

  // Le groupe d'abord, croissant sans sens donné, puis le tri de l'utilisateur ; sans l'un ni l'autre, `null`.
  const orderOf = (): Pick<TableQuery, "sortBy" | "sortDesc"> => {
    const orders: { key: string, isDesc: boolean }[] = [];
    if (groupBy.value?.key != null) {
      orders.push({ key: groupBy.value.key, isDesc: groupBy.value.order === "desc" });
    }
    if (sortBy.value?.key != null && sortBy.value.order != null) {
      orders.push({ key: sortBy.value.key, isDesc: sortBy.value.order === "desc" });
    }
    return orders.length > 0
      ? { sortBy: orders.map(order => order.key), sortDesc: orders.map(order => order.isDesc) }
      : { sortBy: null, sortDesc: null };
  };

  // La recherche, les filtres et le tri du dernier chargement : chaque bloc les envoie, le nombre de lignes la recherche
  // et les filtres.
  let criteria = criteriaOf();
  let order = orderOf();

  // Une instance par bloc gardé, et une pour la demande en cours.
  const instances = _.times(maxBlocks + 1, () => useGetMany());
  // L'instance de la dernière demande : si ses blocs ne sont pas rangés, la reprendre annule sa requête.
  let lastInstance = instances[0];

  // L'ordre du dernier chargement, tel que le serveur l'applique : il range aussi les entités que les notifications
  // modifient ou ajoutent.
  const compare = (): ((a: T, b: T) => number) | null => {
    const { sortBy: keys, sortDesc } = order;
    if (keys == null) {
      return null;
    }
    const directions = keys.map((_key, index) => sortDesc?.[index] ? -1 : 1);
    return (a, b) => {
      for (let index = 0; index < keys.length; index++) {
        const result = collatedSort(columnValue(a, keys[index]), columnValue(b, keys[index]));
        if (result !== 0) {
          return directions[index] * result;
        }
      }
      return 0;
    };
  };

  const blocks = useTableBlocks<T>({ blockSize, maxBlocks }, compare);

  // Une instance qu'aucun bloc gardé ne lit, de préférence celle de la dernière demande. Sinon, celle d'un bloc gardé,
  // qui est oublié : il y a plus de blocs visibles que de blocs gardés.
  const freeInstance = () => {
    const free = [lastInstance, ...instances].find(instance => !blocks.isUsed(instance.entities));
    if (free != null) {
      return free;
    }
    const instance = instances.find(candidate => candidate !== lastInstance) ?? lastInstance;
    blocks.release(instance.entities);
    return instance;
  };

  const fetchSlice = async (slice: TableSlice) => {
    const instance = freeInstance();
    lastInstance = instance;
    const entities = await instance.getMany({ ...criteria, ...order, ...slice });
    return { entities, fetching: instance.fetching };
  };

  const { show, loadNext, reset } = useTableLoader(fetchSlice, blocks, blockSize);
  const scrollPause = useDebounce();
  const searchPause = useDebounce();

  // `load` a été appelé : une recherche, un filtre, un tri ou un groupe changés rechargent la liste.
  let isStarted = false;

  // Le numéro du dernier défilement et celui du dernier chargement : eux seuls vont au bout.
  let lastScroll = 0;
  let lastLoad = 0;

  // « Tout sélectionner » en cours, que les rechargements attendent.
  let selecting: Promise<string[]> | null = null;

  // Pendant un chargement, l'ancienne liste, figée, jusqu'aux premières lignes de la nouvelle.
  const previous = shallowRef<(T | null)[] | null>(null);

  const items = computed((): (T | null)[] => previous.value ?? blocks.items.value);

  // Aucune réponse n'est encore arrivée : il n'y a rien à demander au défilement.
  const isWaiting = computed((): boolean => blocks.total.value == null && blocks.items.value.length === 0);

  const loading = computed((): boolean => previous.value != null || isWaiting.value);

  // Les premières lignes de la nouvelle liste sont là, ou elle est vide : elle remplace l'ancienne.
  const isFirstBlockReceived = computed((): boolean => blocks.has(0) || blocks.total.value === 0);

  const loadTotal = async (): Promise<void> => {
    const load = ++lastLoad;
    const count = await countMany(criteria);
    if (load === lastLoad && count.value != null) {
      blocks.setTotal(count.value);
    }
  };

  // Arrête le défilement précédent : sa pause, et ce qu'il continuait à charger.
  const stop = () => {
    scrollPause.cancel();
    lastScroll++;
  };

  // Oublie les lignes reçues et ce qui était en route : défilement et requêtes.
  const forget = () => {
    stop();
    blocks.clear();
    reset();
  };

  // Charge la liste avec la recherche, les filtres et le tri actuels. Le nombre de lignes ne change qu'avec la recherche
  // et les filtres : un tri garde celui de l'ancienne liste. Une liste qui échoue n'affiche plus l'ancienne.
  const reload = async (isCounted: boolean): Promise<void> => {
    // Sans « Tout sélectionner » en cours, rien à attendre : la demande part tout de suite.
    if (selecting != null) {
      await selecting.catch(_.noop);
    }
    const total = blocks.total.value;
    previous.value = items.value.length > 0 ? items.value : null;
    forget();
    criteria = criteriaOf();
    order = orderOf();
    if (!isCounted && total != null) {
      blocks.setTotal(total);
    }
    try {
      await Promise.all([loadNext(), isCounted || total == null ? loadTotal() : null]);
    }
    catch (error) {
      previous.value = null;
      throw error;
    }
  };

  const load = async (): Promise<void> => {
    isStarted = true;
    await reload(true);
  };

  // Une recherche, un filtre ou un tri qui ne change pas la demande ne recharge rien. Avant `load` non plus : c'est lui
  // qui enverra la première demande, avec eux.
  const loadIfChanged = async (): Promise<void> => {
    if (!isStarted) {
      return;
    }
    const isCounted = !_.isEqual(criteriaOf(), criteria);
    if (isCounted || !_.isEqual(orderOf(), order)) {
      await reload(isCounted);
    }
  };

  // Une recherche part quand la frappe marque une pause. En attendant, la liste reste celle d'avant.
  const onUpdateSearch = async (value: string | null): Promise<void> => {
    search.value = value;
    await new Promise<void>(resolve => searchPause.debounce(resolve, searchDebounce));
    await loadIfChanged();
  };

  const onUpdateFilters = async (value: TableFilters): Promise<void> => {
    setFilters(value);
    await loadIfChanged();
  };

  const onUpdateSortBy = async (value: FSDataTableOrder | null): Promise<void> => {
    sortBy.value = value;
    await loadIfChanged();
  };

  const onUpdateGroupBy = async (value: FSDataTableOrder | null): Promise<void> => {
    groupBy.value = value;
    await loadIfChanged();
  };

  const onUpdateRange = async ({ first, end }: VirtualRange): Promise<void> => {
    stop();
    // Avant la première réponse, ou sans ligne visible (une table hors de l'écran), il n'y a rien à demander.
    if (isWaiting.value || first >= end) {
      return;
    }
    const scroll = lastScroll;
    const areVisibleReceived = show(blocks.blockOf(first), blocks.blockOf(end - 1));
    if (!areVisibleReceived) {
      await new Promise<void>(resolve => scrollPause.debounce(resolve, scrollDebounce));
    }
    let isLoading = true;
    while (isLoading && scroll === lastScroll) {
      isLoading = await loadNext();
    }
  };

  // Demande les lignes qui manquent comme si toute la liste était visible, puis rend leurs ids. Un défilement pendant ce
  // temps change les lignes visibles : chaque tour les rétablit.
  const loadAll = async (): Promise<string[]> => {
    let isLoading = true;
    while (isLoading && items.value.includes(null)) {
      show(0, blocks.blockOf(items.value.length - 1));
      isLoading = await loadNext();
    }
    return _.compact(items.value).map(item => item.id);
  };

  const selectAll = async (): Promise<string[]> => {
    if (items.value.length > SELECT_ALL_LIMIT) {
      throw new Error(`Select all is limited to ${SELECT_ALL_LIMIT} rows`);
    }
    const loading = loadAll();
    selecting = loading;
    try {
      return await loading;
    }
    finally {
      if (selecting === loading) {
        selecting = null;
      }
    }
  };

  watch(isFirstBlockReceived, (isReceived) => {
    if (isReceived) {
      previous.value = null;
    }
  });

  onScopeDispose(() => {
    stop();
    searchPause.cancel();
  });

  return {
    items,
    loading,
    search,
    filters,
    sortBy,
    groupBy,
    load,
    onUpdateSearch,
    onUpdateFilters,
    onUpdateSortBy,
    onUpdateGroupBy,
    onUpdateRange,
    selectAll
  };
};
