import { computed } from "vue";

import type { FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";
import { columnValue } from "@dative-gpi/foundation-shared-components/utils/tables";

/** Le séparateur d'un groupe : sa clé, la valeur commune de ses lignes, et leurs positions dans `items` (`first` à `end` exclu). */
export interface TableGroupRow {
  id: string;
  isGroup: true;
  value: unknown;
  first: number;
  end: number;
}

export type TableRow<T> = T | TableGroupRow | null;

// Ce que la grille affiche, et la correspondance entre ses lignes et celles de la liste.
interface GroupedRows<T> {
  rows: TableRow<T>[];
  // Pour chaque ligne de la grille, et une de plus, le nombre de lignes de la liste avant elle.
  itemsBefore: number[];
  // Pour chaque ligne de la liste, sa ligne dans la grille.
  rowOf: number[];
}

/** Une ligne de la grille est-elle le séparateur d'un groupe ? */
export const isGroupRow = (row: unknown): row is TableGroupRow => row != null && (row as Partial<TableGroupRow>).isGroup === true;

/**
 * Les lignes qu'une table (`FSVirtualTableUI`) donne à sa grille quand la liste est groupée : un séparateur avant chaque
 * groupe, que la table découvre dans les lignes. La liste trie d'abord par groupe (D19) : la table n'a qu'à comparer une
 * ligne à la précédente. Une ligne pas encore reçue (`null`) ne dit pas son groupe : la ligne reçue qui la suit est
 * comparée à la dernière reçue avant elle, et le séparateur se place au fil des blocs.
 *
 * - `rows` : les lignes de la grille, `items` lui-même sans groupe ;
 * - `itemRange` : les lignes de la liste dans une plage de lignes de la grille, pour `update:range` ;
 * - `rowIndex` : la ligne de la grille d'une ligne de la liste, pour `scrollToIndex`.
 * @param items les lignes de la liste, `null` pour une ligne pas encore reçue
 * @param groupBy la colonne du groupe, ou `null`
 */
export const useTableGroups = <T extends object>(items: () => (T | null)[], groupBy: () => FSDataTableOrder | null) => {
  const grouped = computed((): GroupedRows<T> | null => {
    const key = groupBy()?.key;
    if (key == null) {
      return null;
    }
    const list = items();
    const rows: TableRow<T>[] = [];
    const itemsBefore: number[] = [];
    const rowOf: number[] = [];
    const occurrences = new Map<string, number>();
    let current: TableGroupRow | null = null;
    list.forEach((item, index) => {
      if (item != null) {
        const value = columnValue(item, key);
        if (current == null || current.value !== value) {
          if (current != null) {
            current.end = index;
          }
          // Deux groupes de même valeur (une entité modifiée pas encore rangée) gardent des clés distinctes.
          const name = String(value);
          const occurrence = occurrences.get(name) ?? 0;
          occurrences.set(name, occurrence + 1);
          current = { id: `data-table-group:${name}:${occurrence}`, isGroup: true, value, first: index, end: list.length };
          itemsBefore.push(index);
          rows.push(current);
        }
      }
      itemsBefore.push(index);
      rowOf.push(rows.length);
      rows.push(item);
    });
    itemsBefore.push(list.length);
    return { rows, itemsBefore, rowOf };
  });

  const rows = computed((): TableRow<T>[] => grouped.value?.rows ?? items());

  const itemRange = ({ first, end }: VirtualRange): VirtualRange => {
    const before = grouped.value?.itemsBefore;
    if (before == null) {
      return { first, end };
    }
    const last = before.length - 1;
    return { first: before[Math.min(first, last)], end: before[Math.min(end, last)] };
  };

  const rowIndex = (index: number): number => grouped.value?.rowOf[index] ?? index;

  return {
    rows,
    itemRange,
    rowIndex
  };
};
