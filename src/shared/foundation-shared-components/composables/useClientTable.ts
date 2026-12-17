import { computed, ref, watch, type Ref } from "vue";

import type { FSDataTableColumn, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { containsSearchTerm } from "@dative-gpi/foundation-shared-domain/tools";
import { alphanumericSort } from "@dative-gpi/foundation-shared-components/utils/sort";
import { columnValue, SELECT_ALL_LIMIT } from "@dative-gpi/foundation-shared-components/utils/tables";

import { useTableFilters, type TableFilters } from "./useTableFilters";

type SearchedColumn = FSDataTableColumn & { value: string };

type Compare<T> = (a: T, b: T) => number;

// L'ordre d'une colonne, comme dans les tables de Vuetify : `sortRaw` compare deux lignes, `sort` deux valeurs de la
// colonne (`alphanumericSort` par défaut). `null` sans colonne ni sens.
const compareBy = <T extends object>(headers: FSDataTableColumn[], order: FSDataTableOrder | null): Compare<T> | null => {
  const key = order?.key;
  const column = headers.find(header => header.value === key);
  if (key == null || order?.order == null) {
    return null;
  }
  const compareValues = column?.sort ?? alphanumericSort;
  const compare = column?.sortRaw ?? ((a: T, b: T) => compareValues(columnValue(a, key), columnValue(b, key)));
  const direction = order.order === "desc" ? -1 : 1;
  return (a, b) => direction * compare(a, b);
};

// Les lignes dans l'ordre du groupe, puis du tri de l'utilisateur (D19). Le groupe se trie dans l'ordre croissant quand
// il n'a pas de sens, et sans que sa colonne soit une colonne de la table. Des lignes égales gardent leur ordre.
const sortRows = <T extends object>(rows: T[], headers: FSDataTableColumn[], sortBy: FSDataTableOrder | null, groupBy: FSDataTableOrder | null): T[] => {
  const byGroup = groupBy?.key != null ? compareBy<T>(headers, { key: groupBy.key, order: groupBy.order ?? "asc" }) : null;
  const bySort = headers.some(header => header.value === sortBy?.key) ? compareBy<T>(headers, sortBy) : null;
  const compares = [byGroup, bySort].filter((compare): compare is Compare<T> => compare != null);
  if (compares.length === 0) {
    return rows;
  }
  return [...rows].sort((a, b) => {
    for (const compare of compares) {
      const result = compare(a, b);
      if (result !== 0) {
        return result;
      }
    }
    return 0;
  });
};

/**
 * Ce qu'une liste donne à sa table (`FSVirtualTableUI`) quand elle charge toutes ses entités en une requête : elle les
 * cherche, les filtre et les trie en mémoire. Rend les mêmes valeurs que `useServerTable` : une liste a le même template
 * dans les deux modes.
 *
 * - `items` : les entités qui correspondent à la recherche et aux filtres, dans l'ordre du tri ;
 * - `loading` : la liste attend une réponse. Vrai dès l'ouverture, avant même le départ de la requête : `fetching` seul
 *   ne le dit pas, et la table annoncerait une liste vide ;
 * - `search`, `filters`, `sortBy`, `groupBy` : ce que la table affiche ;
 * - `onUpdateSearch`, `onUpdateFilters`, `onUpdateSortBy` : l'utilisateur a changé la recherche, les filtres ou le tri.
 *   La recherche porte sur les colonnes cherchables (`searchable`, vrai par défaut), affichées ou masquées ;
 * - `onUpdateGroupBy` : la liste se groupe par une colonne, ou plus. Elle trie d'abord par groupe, puis selon le tri de
 *   l'utilisateur (D19) ;
 * - `onUpdateRange` : rien à charger au défilement ;
 * - `selectAll` : les `id` des lignes que sélectionne « Tout sélectionner » (`select:all` de la table), celles qui
 *   correspondent à la recherche et aux filtres. La table ne le propose que jusqu'à 500 lignes (`SELECT_ALL_LIMIT`).
 *
 * Une entité ajoutée, remplacée ou retirée par une notification (Bones remplace alors le tableau d'`entities`) est
 * cherchée, filtrée et triée comme les autres.
 * @param entities les entités de `getMany`
 * @param fetching `getMany` attend une réponse
 * @param headers les colonnes de la table
 */
export const useClientTable = <T extends { id: string }>(entities: Ref<T[]>, fetching: Ref<boolean>, headers: () => FSDataTableColumn[]) => {
  const { filters, isShown, setFilters } = useTableFilters(headers, () => entities.value);

  const loaded = ref(false);
  const search = ref<string | null>(null);
  const sortBy = ref<FSDataTableOrder | null>(null);
  const groupBy = ref<FSDataTableOrder | null>(null);

  // Trier d'abord : une frappe dans la recherche ne refait que le filtre, sur une liste déjà triée.
  const sorted = computed((): T[] => sortRows(entities.value, headers(), sortBy.value, groupBy.value));

  const searchedColumns = computed((): SearchedColumn[] => headers()
    .filter((header): header is SearchedColumn => header.value != null && header.searchable !== false));

  // Toutes reçues : aucune n'est `null`.
  const found = computed((): T[] => {
    const term = search.value ? search.value.toLowerCase() : null;
    const isFound = (entity: T) => term == null || searchedColumns.value.some(column => containsSearchTerm(columnValue(entity, column.value), term));
    return sorted.value.filter(entity => isShown(entity) && isFound(entity));
  });

  const items = computed((): (T | null)[] => found.value);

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

  const onUpdateGroupBy = async (value: FSDataTableOrder | null): Promise<void> => {
    groupBy.value = value;
  };

  const onUpdateRange = async (): Promise<void> => {};

  const selectAll = async (): Promise<string[]> => {
    if (found.value.length > SELECT_ALL_LIMIT) {
      throw new Error(`Select all is limited to ${SELECT_ALL_LIMIT} rows`);
    }
    return found.value.map(entity => entity.id);
  };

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
    groupBy,
    onUpdateSearch,
    onUpdateFilters,
    onUpdateSortBy,
    onUpdateGroupBy,
    onUpdateRange,
    selectAll
  };
};
