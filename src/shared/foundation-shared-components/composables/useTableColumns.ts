import { computed } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils";

type ShownColumn = FSDataTableColumn & { value: string };

/**
 * Une colonne affichée : celle de la grille, le nom du slot de ses cellules, dans la grille et dans la table, celui de son
 * en-tête, l'icône qui remplace son texte dans l'en-tête, si elle se trie, et si elle est la première ou la dernière (elle
 * ne se déplace pas au-delà).
 */
export interface TableColumn extends VirtualGridColumn {
  icon: string | null;
  cellSlot: string;
  itemSlot: string;
  headerSlot: string;
  sortable: boolean;
  isFirst: boolean;
  isLast: boolean;
}

/**
 * Les colonnes qu'une table (`FSVirtualTableUI`) donne à sa grille : sans celles qui sont masquées par la configuration
 * de l'utilisateur, dans l'ordre de leur `index`. Celles qui n'ont pas de largeur se partagent la place restante. La
 * table ne propose pas, pour le moment, de les masquer ni de les déplacer (D38).
 * @param headers les colonnes de la table, et leur configuration
 */
export const useTableColumns = (headers: () => FSDataTableColumn[]) => {
  const shownHeaders = computed((): ShownColumn[] => headers()
    .filter((header): header is ShownColumn => !header.hidden && header.value != null)
    .sort((a, b) => a.index - b.index));

  const columns = computed((): TableColumn[] => shownHeaders.value.map((header, position) => ({
    text: header.text,
    value: header.value,
    width: header.width,
    grow: header.width == null,
    align: header.align ?? "start",
    icon: header.icon ?? null,
    cellSlot: `cell.${header.value}`,
    itemSlot: `item.${header.value}`,
    headerSlot: `header.${header.value}`,
    sortable: !!header.sortable,
    isFirst: position === 0,
    isLast: position === shownHeaders.value.length - 1
  })));

  return {
    columns
  };
};
