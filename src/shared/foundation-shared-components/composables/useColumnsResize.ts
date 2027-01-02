import { computed, ref } from "vue";

import type { ColumnWidths } from "@dative-gpi/foundation-shared-components/utils/virtuals";

/**
 * Change la largeur d'une colonne d'une grille (`FSVirtualGrid`). Au moment où l'utilisateur l'attrape, toutes les colonnes
 * prennent en px la largeur qu'elles ont à l'écran ; ensuite, elle seule change. Les autres se décalent, sans rétrécir ni
 * s'étirer.
 *
 * - `actualWidths` : les largeurs à afficher ; la colonne tenue suit le pointeur ;
 * - `resizedColumn` : la colonne que l'utilisateur tient, `null` sinon ;
 * - `grab`, `drag`, `release` : il attrape une colonne, déplace le pointeur (son abscisse, en px), la lâche ;
 * - `cancel` : le navigateur interrompt le geste, les colonnes reprennent leur largeur ;
 * - `resizeBy` : une colonne change d'un pas, au clavier.
 * @param widths les largeurs des colonnes à l'écran, hors de tout geste
 * @param minWidths la plus petite largeur de chaque colonne
 * @param onResize reçoit les largeurs de toutes les colonnes, une seule fois par geste : quand la colonne est lâchée
 */
export const useColumnsResize = (widths: () => ColumnWidths, minWidths: () => ColumnWidths, onResize: (widths: ColumnWidths) => void) => {
  // La colonne tenue, l'abscisse où elle a été attrapée, et les largeurs de toutes les colonnes à ce moment.
  const grabbed = ref<{ column: string, x: number, widths: ColumnWidths } | null>(null);
  const delta = ref(0);

  const resizedColumn = computed((): string | null => grabbed.value?.column ?? null);

  // Une colonne déjà plus étroite que son minimum garde sa largeur : l'attraper ne l'élargit pas d'un coup.
  const resize = (from: ColumnWidths, column: string, change: number): ColumnWidths => ({
    ...from,
    [column]: Math.max(from[column] + change, Math.min(from[column], minWidths()[column]))
  });

  // Une colonne arrivée pendant le geste a la largeur que la grille lui donne.
  const actualWidths = computed((): ColumnWidths => grabbed.value
    ? { ...widths(), ...resize(grabbed.value.widths, grabbed.value.column, delta.value) }
    : widths());

  const grab = (column: string, x: number): void => {
    grabbed.value = { column, x, widths: widths() };
    delta.value = 0;
  };

  const drag = (x: number): void => {
    if (grabbed.value) {
      delta.value = x - grabbed.value.x;
    }
  };

  // Un simple clic, sans déplacement, ne change rien.
  const release = (): void => {
    if (grabbed.value && delta.value !== 0) {
      onResize(actualWidths.value);
    }
    grabbed.value = null;
  };

  const cancel = (): void => {
    grabbed.value = null;
  };

  const resizeBy = (column: string, step: number): void => {
    onResize(resize(widths(), column, step));
  };

  return {
    actualWidths,
    resizedColumn,
    grab,
    drag,
    release,
    cancel,
    resizeBy
  };
};
