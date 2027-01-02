import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import { useColumnsMove, type MovableColumn } from "../../src/shared/foundation-shared-components/composables/useColumnsMove";
import type { ColumnMove } from "../../src/shared/foundation-shared-components/utils/virtuals";

const column = (value: string, width = 100, movable = true): MovableColumn => ({ value, width, movable });

// Une colonne fixe (la criticité), puis quatre colonnes de 100 px. Le parent applique les déplacements qu'il reçoit.
const setup = (initial = [column("criticity", 80, false), column("type"), column("date"), column("device"), column("status")]) => {
  const columns = ref(initial);
  const scrollLeft = ref(0);
  const onMove = vi.fn(({ column: moved, before }: ColumnMove) => {
    const others = columns.value.filter(({ value }) => value !== moved);
    others.splice(before == null ? others.length : others.findIndex(({ value }) => value === before), 0, columns.value.find(({ value }) => value === moved)!);
    columns.value = others;
  });
  const move = useColumnsMove(() => columns.value, () => 0, () => scrollLeft.value, onMove);
  return { scrollLeft, onMove, order: () => columns.value.map(({ value }) => value), ...move };
};

describe("useColumnsMove", () => {
  it("follows the pointer, and shifts the columns it covers by half", () => {
    const { movedColumn, offsets, press, drag } = setup();
    press("device", 300);
    drag(260);
    expect(movedColumn.value).toBe("device");
    expect(offsets.value).toEqual([0, 0, 0, -40, 0]);
    drag(240);
    expect(offsets.value).toEqual([0, 0, 100, -60, 0]);
    drag(140);
    expect(offsets.value).toEqual([0, 100, 100, -160, 0]);
  });

  it("gives the move once, when the column is released", () => {
    const { onMove, movedColumn, offsets, order, press, drag, release } = setup();
    press("device", 300);
    drag(240);
    drag(140);
    expect(onMove).not.toHaveBeenCalled();
    release();
    expect(onMove).toHaveBeenCalledTimes(1);
    expect(onMove).toHaveBeenCalledWith({ column: "device", before: "type" });
    expect(order()).toEqual(["criticity", "device", "type", "date", "status"]);
    expect([movedColumn.value, offsets.value]).toEqual([null, null]);
  });

  it("moves a column to the end", () => {
    const { onMove, press, drag, release } = setup();
    press("type", 100);
    drag(1000);
    release();
    expect(onMove).toHaveBeenCalledWith({ column: "type", before: null });
  });

  it("leaves a click alone: the column moves only after a few pixels", () => {
    const { onMove, movedColumn, press, drag, release } = setup();
    press("type", 100);
    drag(103);
    expect(movedColumn.value).toBeNull();
    release();
    expect(onMove).not.toHaveBeenCalled();
  });

  it("does nothing when the column comes back to its place", () => {
    const { onMove, press, drag, release } = setup();
    press("type", 100);
    drag(300);
    drag(110);
    release();
    expect(onMove).not.toHaveBeenCalled();
  });

  it("puts the columns back when the gesture is given up", () => {
    const { onMove, offsets, press, drag, cancel, release } = setup();
    press("type", 100);
    drag(300);
    cancel();
    expect(offsets.value).toBeNull();
    // Le pointeur est encore appuyé : rien ne repart avant un nouvel appui.
    drag(320);
    release();
    expect(offsets.value).toBeNull();
    expect(onMove).not.toHaveBeenCalled();
  });

  it("follows the grid when it scrolls sideways during the gesture", () => {
    const { offsets, scrollLeft, press, drag } = setup();
    press("type", 100);
    drag(110);
    scrollLeft.value = 60;
    expect(offsets.value).toEqual([0, 70, -100, 0, 0]);
  });

  it("gives up when the column disappears during the gesture", () => {
    const columns = ref([column("type"), column("date")]);
    const onMove = vi.fn();
    const { offsets, movedColumn, press, drag, release } = useColumnsMove(() => columns.value, () => 0, () => 0, onMove);
    press("date", 150);
    drag(20);
    columns.value = [column("type")];
    expect([movedColumn.value, offsets.value]).toEqual([null, null]);
    release();
    expect(onMove).not.toHaveBeenCalled();
  });

  it("moves a column by one place from the keyboard, never past a fixed one", () => {
    const { onMove, order, moveBy } = setup();
    moveBy("date", 1);
    expect(onMove).toHaveBeenLastCalledWith({ column: "date", before: "status" });
    moveBy("date", 1);
    expect(order()).toEqual(["criticity", "type", "device", "status", "date"]);
    moveBy("date", 1);
    moveBy("type", -1);
    expect(onMove).toHaveBeenCalledTimes(2);
    moveBy("device", -1);
    expect(order()).toEqual(["criticity", "device", "type", "status", "date"]);
  });
});
