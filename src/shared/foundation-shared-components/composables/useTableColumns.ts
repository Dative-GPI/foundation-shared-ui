import { computed } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils";

/** Une colonne affichée : celle de la grille, le nom du slot de ses cellules, dans la grille et dans la table, et si elle se trie. */
export interface TableColumn extends VirtualGridColumn {
  cellSlot: string;
  itemSlot: string;
  sortable: boolean;
}

/**
 * Les colonnes qu'une table (`FSVirtualTableUI`) donne à sa grille : sans celles qui sont masquées, dans l'ordre de leur
 * `index`. Celles qui n'ont pas de largeur se partagent la place restante.
 * @param headers les colonnes de la table, et leur configuration
 */
export const useTableColumns = (headers: () => FSDataTableColumn[]) => {
  const columns = computed((): TableColumn[] => headers()
    .filter((header): header is FSDataTableColumn & { value: string } => !header.hidden && header.value != null)
    .sort((a, b) => a.index - b.index)
    .map(header => ({
      text: header.text,
      value: header.value,
      width: header.width,
      grow: header.width == null,
      cellSlot: `cell.${header.value}`,
      itemSlot: `item.${header.value}`,
      sortable: !!header.sortable
    })));

  return {
    columns
  };
};
