import _ from "lodash";
import { computed } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import { varToSize } from "@dative-gpi/foundation-shared-components/utils/css";
import { TABLE_CELL_PADDING, TABLE_COLUMN_MIN_WIDTH } from "@dative-gpi/foundation-shared-components/utils/tables";
import type { ColumnMove, ColumnWidths, VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils/virtuals";

type ShownColumn = FSDataTableColumn & { value: string };

/**
 * Une colonne affichée : celle de la grille, le nom du slot de ses cellules, dans la grille et dans la table, celui de son
 * en-tête, l'icône qui remplace son texte dans l'en-tête, si elle se trie, si l'utilisateur peut la masquer (jamais la seule
 * affichée), et si elle est la première.
 */
export interface TableColumn extends VirtualGridColumn {
  icon: string | null;
  cellSlot: string;
  itemSlot: string;
  headerSlot: string;
  sortable: boolean;
  hideable: boolean;
  isFirst: boolean;
}

// La place d'un contenu et des marges d'une cellule, et assez pour l'en-tête quand le contenu est étroit.
const fitContent = (contentWidth: number): number => Math.max(TABLE_COLUMN_MIN_WIDTH, contentWidth + 2 * TABLE_CELL_PADDING);

const columnWidth = ({ width, contentWidth }: FSDataTableColumn) => contentWidth == null ? width : fitContent(contentWidth);

// Jusqu'où elle rétrécit, faute de place ou par l'utilisateur : la place de l'en-tête, ou moins si la liste l'a voulue plus
// étroite (une image, une icône). Un contenu dont la largeur est connue reste entier, et celui dont la liste donne la plus
// petite largeur reste lisible.
const minColumnWidth = ({ width, contentWidth, minContentWidth }: FSDataTableColumn): number => {
  const smallestContent = contentWidth ?? minContentWidth;
  return smallestContent == null
    ? Math.min(TABLE_COLUMN_MIN_WIDTH, varToSize(width ?? TABLE_COLUMN_MIN_WIDTH))
    : fitContent(smallestContent);
};

/** Une colonne masquée, que l'utilisateur peut réafficher : sa clé (`value`) et son nom. */
export interface HiddenColumn {
  key: string;
  title: string;
}

/**
 * Les colonnes qu'une table (`FSVirtualTableUI`) donne à sa grille, et ce que l'utilisateur peut en faire. Celles qui n'ont ni
 * `width` ni `contentWidth` se partagent la place restante.
 *
 * - `columns` : sans celles qui sont masquées, dans l'ordre de leur `index`, après celles qui ne se déplacent pas ;
 * - `hiddenColumns` : celles qui sont masquées, dans le même ordre ;
 * - `moveColumn`, `hideColumn`, `showColumns` : rendent toutes les colonnes de la table après un déplacement, une colonne
 *   masquée ou des colonnes réaffichées, leurs `index` renumérotés de 0 à n - 1. La table les lève (`update:headers`) :
 *   celles qu'elle a reçues ne changent pas.
 * @param headers les colonnes de la table, et leur configuration
 * @param widths les largeurs que l'utilisateur a choisies : elles remplacent celles de la liste
 */
export const useTableColumns = (headers: () => FSDataTableColumn[], widths: () => ColumnWidths = () => ({})) => {
  const orderedHeaders = computed((): FSDataTableColumn[] => _.sortBy(headers(), [header => header.movable !== false, "index"]));

  const shownHeaders = computed((): ShownColumn[] => orderedHeaders.value
    .filter((header): header is ShownColumn => !header.hidden && header.value != null));

  const hiddenColumns = computed((): HiddenColumn[] => orderedHeaders.value
    .filter((header): header is ShownColumn => header.hidden && header.value != null)
    .map(({ value, text }) => ({ key: value, title: text ?? value })));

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
    movable: header.movable !== false,
    icon: header.icon ?? null,
    cellSlot: `cell.${header.value}`,
    itemSlot: `item.${header.value}`,
    headerSlot: `header.${header.value}`,
    sortable: !!header.sortable,
    hideable: header.hideable !== false && shownHeaders.value.length > 1,
    isFirst: position === 0
  })));

  // Deux colonnes n'ont jamais le même `index`.
  const renumber = (ordered: FSDataTableColumn[]): FSDataTableColumn[] => ordered.map((header, index) => ({ ...header, index }));

  // Une colonne masquée garde sa place entre les autres. Lâchée au bout, une colonne suit la dernière affichée.
  const moveColumn = ({ column, before }: ColumnMove): FSDataTableColumn[] => {
    const [moved, others] = _.partition(orderedHeaders.value, header => header.value === column);
    const next = others.findIndex(header => header.value === before);
    const position = next < 0 ? _.findLastIndex(others, header => !header.hidden) + 1 : next;
    return renumber([...others.slice(0, position), ...moved, ...others.slice(position)]);
  };

  const setHidden = (keys: string[], hidden: boolean): FSDataTableColumn[] => renumber(orderedHeaders.value
    .map(header => header.value != null && keys.includes(header.value) ? { ...header, hidden } : header));

  const hideColumn = (key: string): FSDataTableColumn[] => setHidden([key], true);

  const showColumns = (keys: string[]): FSDataTableColumn[] => setHidden(keys, false);

  return {
    columns,
    hiddenColumns,
    moveColumn,
    hideColumn,
    showColumns
  };
};
