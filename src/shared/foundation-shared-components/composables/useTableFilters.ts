import { computed, ref } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import { alphanumericSort } from "@dative-gpi/foundation-shared-components/utils/sort";
import { columnValue } from "@dative-gpi/foundation-shared-components/utils/tables";

/** Une valeur du filtre d'une colonne : son libellé, et si l'utilisateur l'a cochée. */
export interface TableFilterOption {
  // Une valeur de la colonne, quel que soit son type (id, libellé, booléen…), ou `null` pour une valeur absente.
  // `any` et non `unknown` : les slots des consommateurs la lisent comme une chaîne.
  value: any;
  text: string;
  checked: boolean;
}

/**
 * Ce que la table (`FSVirtualTableUI`) affiche : pour chaque colonne filtrable, ses valeurs, et celles qui sont cochées.
 * Rien de coché, la colonne ne filtre pas ; sinon, seules les lignes des valeurs cochées restent (D38).
 */
export type TableFilters = Record<string, TableFilterOption[]>;

/** Pour chaque colonne où l'utilisateur a coché des valeurs, celles qu'il garde. */
export type TableColumnFilters = Record<string, unknown[]>;

type FilterableColumn = FSDataTableColumn & { value: string };

// Les valeurs d'une ligne dans une colonne : chaque élément d'un tableau, et `null` pour une valeur absente ou un
// tableau vide. Une colonne qui a une `innerValue` filtre sur ce qu'elle rend.
const valuesOf = (row: object, column: FilterableColumn): unknown[] => {
  const value = columnValue(row, column.value);
  const values: unknown[] = Array.isArray(value) ? value : [value];
  if (values.length === 0) {
    return [null];
  }
  return values.map((item) => {
    if (item == null) {
      return null;
    }
    return column.innerValue ? column.innerValue(item) : item;
  });
};

// Les valeurs que propose le filtre d'une colonne : celles que fournit la liste (`fixedFilters`), dans son ordre, sinon
// celles que prennent les lignes, sans doublon, dans l'ordre alphabétique.
const optionsOf = (column: FilterableColumn, rows: object[]): Omit<TableFilterOption, "checked">[] => {
  if (column.fixedFilters) {
    return column.fixedFilters.map(option => ({ value: option.value ?? null, text: option.text }));
  }
  return [...new Set(rows.flatMap(row => valuesOf(row, column)))]
    .map(value => ({ value, text: value == null ? "—" : String(value) }))
    .sort((a, b) => alphanumericSort(a.text, b.text));
};

// Une ligne garde-t-elle cette valeur du filtre ? La colonne le dit quand elle a sa propre fonction.
const matches = (row: object, column: FilterableColumn, value: unknown): boolean => {
  if (column.methodFilter) {
    return column.methodFilter(value, columnValue(row, column.value));
  }
  if (column.methodFilterRaw) {
    return column.methodFilterRaw(value, row);
  }
  return valuesOf(row, column).includes(value);
};

/**
 * Les filtres des colonnes d'une table (`FSVirtualTableUI`), dans les deux modes :
 *
 * - `filters` : ce que la table affiche ;
 * - `shown` : pour chaque colonne où l'utilisateur a coché des valeurs, celles qu'il garde, à envoyer au serveur ;
 * - `isShown` : une ligne passe tous les filtres ;
 * - `setFilters` : retient les valeurs cochées, d'après l'événement `update:filters` de la table. Une valeur cochée
 *   qui n'existe plus (entité retirée) ne compte plus.
 * @param headers les colonnes de la table : celles qui sont `filterable`, avec leurs valeurs (`fixedFilters`) et leurs
 * fonctions (`innerValue`, `methodFilter`, `methodFilterRaw`), comme dans `FSDataTableUI`
 * @param rows toutes les lignes, quand la liste les a : elles donnent les valeurs d'une colonne sans `fixedFilters`
 */
export const useTableFilters = (headers: () => FSDataTableColumn[], rows: () => object[] = () => []) => {
  const checked = ref<TableColumnFilters>({});

  const columns = computed((): FilterableColumn[] => headers()
    .filter((header): header is FilterableColumn => !!header.filterable && header.value != null));

  const filters = computed((): TableFilters => Object.fromEntries(columns.value.map(column => [
    column.value,
    optionsOf(column, rows()).map(option => ({ ...option, checked: (checked.value[column.value] ?? []).includes(option.value) }))
  ])));

  const shown = computed((): TableColumnFilters => Object.fromEntries(Object.entries(filters.value)
    .filter(([, options]) => options.some(option => option.checked))
    .map(([key, options]) => [key, options.filter(option => option.checked).map(option => option.value)])));

  // Les colonnes dont une valeur est cochée : les seules qui écartent des lignes.
  const activeColumns = computed((): FilterableColumn[] => columns.value.filter(column => column.value in shown.value));

  const isShown = (row: object): boolean => activeColumns.value
    .every(column => shown.value[column.value].some(value => matches(row, column, value)));

  const setFilters = (value: TableFilters): void => {
    checked.value = Object.fromEntries(Object.entries(value)
      .map(([key, options]) => [key, options.filter(option => option.checked).map(option => option.value)]));
  };

  return {
    filters,
    shown,
    isShown,
    setFilters
  };
};
