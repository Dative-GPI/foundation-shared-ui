import { computed, ref } from "vue";

import { holdColumn, type ColumnMove } from "@dative-gpi/foundation-shared-components/utils/virtuals";

// En deçà, le geste reste un clic : l'en-tête garde son rôle (trier, ouvrir un menu).
const START_DISTANCE = 4;

/** Une colonne de la grille : sa largeur à l'écran, en px, et si l'utilisateur peut la déplacer. */
export interface MovableColumn {
  value: string;
  width: number;
  movable: boolean;
}

/**
 * Déplace une colonne d'une grille (`FSVirtualGrid`). Elle suit le pointeur ; les autres s'écartent pour lui laisser la
 * place, et leur ordre ne change que quand elle est lâchée.
 *
 * - `movedColumn` : la colonne que l'utilisateur déplace, `null` sinon, et tant qu'il n'a fait qu'appuyer ;
 * - `offsets` : pendant le geste, de combien chaque colonne s'écarte de sa place, en px ; `null` sinon ;
 * - `press`, `drag`, `release` : il appuie sur un en-tête, déplace le pointeur (son abscisse, en px), le relâche ;
 * - `cancel` : le geste est abandonné, la colonne reprend sa place ;
 * - `moveBy` : au clavier, une colonne passe devant sa voisine de gauche (`-1`) ou derrière celle de droite (`1`).
 * @param columns les colonnes, dans l'ordre où elles sont à l'écran
 * @param gap l'écart entre deux colonnes, en px
 * @param scrollLeft le défilement horizontal de la grille : elle peut défiler pendant le geste
 * @param onMove reçoit le déplacement, une fois par geste, quand la colonne change de place
 */
export const useColumnsMove = (columns: () => MovableColumn[], gap: () => number, scrollLeft: () => number, onMove: (move: ColumnMove) => void) => {
  const pressed = ref<{ column: string, x: number } | null>(null);
  const pointer = ref(0);
  const isMoving = ref(false);

  const delta = computed((): number => pressed.value ? pointer.value + scrollLeft() - pressed.value.x : 0);

  // `null` hors d'un geste, et si la colonne tenue vient de disparaître.
  const held = computed((): number | null => {
    const index = pressed.value && isMoving.value ? columns().findIndex(column => column.value === pressed.value?.column) : -1;
    return index < 0 ? null : index;
  });

  const movement = computed(() => held.value == null ? null : holdColumn(columns(), gap(), held.value, delta.value));

  const movedColumn = computed((): string | null => held.value == null ? null : columns()[held.value].value);

  const offsets = computed((): number[] | null => movement.value?.offsets ?? null);

  // La colonne `from` prend la place `to` : devant celle qui la suit alors.
  const move = (from: number, to: number): void => {
    if (from !== to) {
      const others = columns().filter((_column, index) => index !== from);
      onMove({ column: columns()[from].value, before: others[to]?.value ?? null });
    }
  };

  const press = (column: string, x: number): void => {
    pressed.value = { column, x: x + scrollLeft() };
    pointer.value = x;
    isMoving.value = false;
  };

  const drag = (x: number): void => {
    pointer.value = x;
    if (Math.abs(delta.value) >= START_DISTANCE) {
      isMoving.value = true;
    }
  };

  const cancel = (): void => {
    pressed.value = null;
    isMoving.value = false;
  };

  const release = (): void => {
    const from = held.value;
    const to = movement.value?.target;
    cancel();
    if (from != null && to != null) {
      move(from, to);
    }
  };

  const moveBy = (column: string, step: -1 | 1): void => {
    const from = columns().findIndex(({ value }) => value === column);
    if (columns()[from + step]?.movable) {
      move(from, from + step);
    }
  };

  return {
    movedColumn,
    offsets,
    press,
    drag,
    release,
    cancel,
    moveBy
  };
};
