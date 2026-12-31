import { computed } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils";

type ShownColumn = FSDataTableColumn & { value: string };

/**
 * Une colonne affichée : celle de la grille, le nom du slot de ses cellules, dans la grille et dans la table, celui de son
 * en-tête, si elle se trie, et si elle est la première ou la dernière (elle ne se déplace pas au-delà).
 */
export interface TableColumn extends VirtualGridColumn {
  cellSlot: string;
  itemSlot: string;
  headerSlot: string;
  sortable: boolean;
  isFirst: boolean;
  isLast: boolean;
}

/**
 * Les colonnes qu'une table (`FSVirtualTableUI`) donne à sa grille, et ce que l'utilisateur peut en faire.
 *
 * - `columns` : sans celles qui sont masquées, dans l'ordre de leur `index`. Celles qui n'ont pas de largeur se partagent
 *   la place restante ;
 * - `hiddenHeaders` : les colonnes masquées, que l'utilisateur peut réafficher ;
 * - `hide`, `show`, `move` : rendent les colonnes de la table avec une colonne masquée, réaffichée, ou échangée avec sa
 *   voisine affichée, à gauche (`-1`) ou à droite (`1`). Les `index` sont renumérotés de 0 à n - 1. La table les lève
 *   (`update:headers`) : les colonnes reçues ne changent pas.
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
    cellSlot: `cell.${header.value}`,
    itemSlot: `item.${header.value}`,
    headerSlot: `header.${header.value}`,
    sortable: !!header.sortable,
    isFirst: position === 0,
    isLast: position === shownHeaders.value.length - 1
  })));

  const hiddenHeaders = computed((): ShownColumn[] => headers()
    .filter((header): header is ShownColumn => header.hidden && header.value != null)
    .sort((a, b) => a.index - b.index));

  // Les colonnes, une colonne changée, dans l'ordre donné, renumérotées : deux colonnes n'ont jamais le même `index`.
  const renumber = (ordered: FSDataTableColumn[]): FSDataTableColumn[] => ordered.map((header, index) => ({ ...header, index }));

  const ordered = (): FSDataTableColumn[] => [...headers()].sort((a, b) => a.index - b.index);

  const setHidden = (value: string, hidden: boolean): FSDataTableColumn[] => renumber(ordered()
    .map(header => header.value === value ? { ...header, hidden } : header));

  const hide = (value: string): FSDataTableColumn[] => setHidden(value, true);

  const show = (value: string): FSDataTableColumn[] => setHidden(value, false);

  // Une colonne masquée entre les deux ne compte pas : le déplacement se voit toujours.
  const move = (value: string, direction: -1 | 1): FSDataTableColumn[] => {
    const shown = shownHeaders.value;
    const position = shown.findIndex(header => header.value === value);
    const neighbour = shown[position + direction];
    const all = ordered();
    if (position < 0 || neighbour == null) {
      return renumber(all);
    }
    const from = all.findIndex(header => header.value === value);
    const to = all.findIndex(header => header.value === neighbour.value);
    const swapped = [...all];
    swapped[from] = all[to];
    swapped[to] = all[from];
    return renumber(swapped);
  };

  return {
    columns,
    hiddenHeaders,
    hide,
    show,
    move
  };
};
