import { computed, ref, watch, type Ref } from "vue";

import type { FSDataTableColumn, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { containsSearchTerm } from "@dative-gpi/foundation-shared-domain/tools";
import { alphanumericSort } from "@dative-gpi/foundation-shared-components/utils/sort";
import { columnValue } from "@dative-gpi/foundation-shared-components/utils/tables";

import { useTableFilters, type TableFilters } from "./useTableFilters";

type SearchedColumn = FSDataTableColumn & { value: string };

// Les lignes dans l'ordre du tri, comme dans les tables de Vuetify : `sortRaw` compare deux lignes, `sort` deux valeurs
// de la colonne (`alphanumericSort` par défaut). Des lignes égales gardent leur ordre.
const sortRows = <T extends object>(rows: T[], headers: FSDataTableColumn[], sortBy: FSDataTableOrder | null): T[] => {
  const key = sortBy?.key;
  const column = headers.find(header => header.value === key);
  if (key == null || column == null || sortBy?.order == null) {
    return rows;
  }
  const compareValues = column.sort ?? alphanumericSort;
  const compare = column.sortRaw ?? ((a: T, b: T) => compareValues(columnValue(a, key), columnValue(b, key)));
  const direction = sortBy.order === "desc" ? -1 : 1;
  return [...rows].sort((a, b) => direction * compare(a, b));
};

/**
 * Ce qu'une liste donne à sa table (`FSVirtualTableUI`) quand elle charge toutes ses entités en une requête : elle les
 * cherche, les filtre et les trie en mémoire. Rend les mêmes valeurs que `useServerTable` : une liste a le même template
 * dans les deux modes.
 *
 * - `items` : les entités qui correspondent à la recherche et aux filtres, dans l'ordre du tri ;
 * - `loading` : la liste attend une réponse. Vrai dès l'ouverture, avant même le départ de la requête : `fetching` seul
 *   ne le dit pas, et la table annoncerait une liste vide ;
 * - `search`, `filters`, `sortBy` : ce que la table affiche ;
 * - `onUpdateSearch`, `onUpdateFilters`, `onUpdateSortBy` : l'utilisateur a changé la recherche, les filtres ou le tri.
 *   La recherche porte sur les colonnes cherchables (`searchable`, vrai par défaut), affichées ou masquées ;
 * - `onUpdateRange` : rien à charger au défilement.
 * @param entities les entités de `getMany`
 * @param fetching `getMany` attend une réponse
 * @param headers les colonnes de la table
 */
export const useClientTable = <T extends object>(entities: Ref<T[]>, fetching: Ref<boolean>, headers: () => FSDataTableColumn[]) => {
  const { filters, isShown, setFilters } = useTableFilters(headers, () => entities.value);

  const loaded = ref(false);
  const search = ref<string | null>(null);
  const sortBy = ref<FSDataTableOrder | null>(null);

  // Trier d'abord : une frappe dans la recherche ne refait que le filtre, sur une liste déjà triée.
  const sorted = computed((): T[] => sortRows(entities.value, headers(), sortBy.value));

  const searchedColumns = computed((): SearchedColumn[] => headers()
    .filter((header): header is SearchedColumn => header.value != null && header.searchable !== false));

  const items = computed((): (T | null)[] => {
    const term = search.value ? search.value.toLowerCase() : null;
    const isFound = (entity: T) => term == null || searchedColumns.value.some(column => containsSearchTerm(columnValue(entity, column.value), term));
    return sorted.value.filter(entity => isShown(entity) && isFound(entity));
  });

  const loading = computed((): boolean => fetching.value || !loaded.value);

  const onUpdateSearch = async (value: string | null): Promise<void> => {
    search.value = value;
  };

  const onUpdateFilters = async (value: TableFilters): Promise<void> => {
    setFilters(value);
  };

  const onUpdateSortBy = async (value: FSDataTableOrder | null): Promise<void> => {
    sortBy.value = value;
  };

  const onUpdateRange = async (): Promise<void> => {};

  // `sync` : une réponse arrivée avant le rendu suivant remet `fetching` à sa valeur de départ, et un `watch` ordinaire
  // ne verrait aucun changement.
  watch(fetching, (isFetching) => {
    if (!isFetching) {
      loaded.value = true;
    }
  }, { flush: "sync" });

  return {
    items,
    loading,
    search,
    filters,
    sortBy,
    onUpdateSearch,
    onUpdateFilters,
    onUpdateSortBy,
    onUpdateRange
  };
};
