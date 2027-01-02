import { computed } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import { varToSize } from "@dative-gpi/foundation-shared-components/utils/css";
import { TABLE_CELL_PADDING } from "@dative-gpi/foundation-shared-components/utils/tables";
import { DEFAULT_COLUMN_WIDTH, type ColumnWidths, type VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils/virtuals";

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

// La place d'un contenu et des marges d'une cellule, et assez pour l'en-tête quand le contenu est étroit.
const fitContent = (contentWidth: number): number => Math.max(DEFAULT_COLUMN_WIDTH, contentWidth + 2 * TABLE_CELL_PADDING);

const columnWidth = ({ width, contentWidth }: FSDataTableColumn) => contentWidth == null ? width : fitContent(contentWidth);

// Jusqu'où elle rétrécit, faute de place ou par l'utilisateur : la place de l'en-tête (son titre, son tri et son filtre), ou
// moins si la liste l'a voulue plus étroite (une image, une icône). Un contenu dont la largeur est connue reste entier, et
// celui dont la liste donne la plus petite largeur reste lisible.
const minColumnWidth = ({ width, contentWidth, minContentWidth }: FSDataTableColumn): number => {
  const smallestContent = contentWidth ?? minContentWidth;
  return smallestContent == null
    ? Math.min(DEFAULT_COLUMN_WIDTH, varToSize(width ?? DEFAULT_COLUMN_WIDTH))
    : fitContent(smallestContent);
};

/**
 * Les colonnes qu'une table (`FSVirtualTableUI`) donne à sa grille : sans celles qui sont masquées par la configuration
 * de l'utilisateur, dans l'ordre de leur `index`. Celles qui n'ont ni `width` ni `contentWidth` se partagent la place
 * restante. L'utilisateur peut changer leur largeur ; la table ne propose pas, pour le moment, de les masquer ni de les
 * déplacer (D38).
 * @param headers les colonnes de la table, et leur configuration
 * @param widths les largeurs que l'utilisateur a choisies : elles remplacent celles de la liste
 */
export const useTableColumns = (headers: () => FSDataTableColumn[], widths: () => ColumnWidths = () => ({})) => {
  const shownHeaders = computed((): ShownColumn[] => headers()
    .filter((header): header is ShownColumn => !header.hidden && header.value != null)
    .sort((a, b) => a.index - b.index));

  // La largeur choisie par l'utilisateur, sans jamais couper un contenu qui s'est élargi depuis.
  const shownWidth = (header: ShownColumn) => widths()[header.value] == null
    ? columnWidth(header)
    : Math.max(widths()[header.value], minColumnWidth(header));

  const columns = computed((): TableColumn[] => shownHeaders.value.map((header, position) => ({
    text: header.text,
    value: header.value,
    width: shownWidth(header),
    grow: widths()[header.value] == null && header.width == null && header.contentWidth == null,
    align: header.align ?? "start",
    resizable: true,
    minWidth: minColumnWidth(header),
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
