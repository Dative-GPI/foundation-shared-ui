import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import { useColumnsResize } from "../../src/shared/foundation-shared-components/composables/useColumnsResize";
import type { ColumnWidths } from "../../src/shared/foundation-shared-components/utils/virtuals";

// Quatre colonnes de même largeur, qui remplissent une grille de 1000 px. Le parent garde les largeurs qu'il reçoit.
const setup = (initial: ColumnWidths = { label: 250, code: 250, model: 250, status: 250 }) => {
  const widths = ref(initial);
  const onResize = vi.fn((value: ColumnWidths) => {
    widths.value = value;
  });
  const resize = useColumnsResize(() => widths.value, () => ({ label: 100, code: 100, model: 100, status: 196, icon: 80 }), onResize);
  return { widths, onResize, ...resize };
};

describe("useColumnsResize", () => {
  it("widens the grabbed column only: the others keep the width they have on screen", () => {
    const { actualWidths, grab, drag } = setup();
    grab("label", 250);
    drag(350);
    expect(actualWidths.value).toEqual({ label: 350, code: 250, model: 250, status: 250 });
  });

  it("narrows the grabbed column only: the others do not take the freed space", () => {
    const { actualWidths, grab, drag } = setup();
    grab("code", 500);
    drag(420);
    expect(actualWidths.value).toEqual({ label: 250, code: 170, model: 250, status: 250 });
  });

  it("gives every width once, when the column is released", () => {
    const { onResize, resizedColumn, grab, drag, release } = setup();
    grab("label", 250);
    expect(resizedColumn.value).toBe("label");
    drag(300);
    drag(350);
    expect(onResize).not.toHaveBeenCalled();

    release();
    expect(onResize).toHaveBeenCalledTimes(1);
    expect(onResize).toHaveBeenCalledWith({ label: 350, code: 250, model: 250, status: 250 });
    expect(resizedColumn.value).toBeNull();
  });

  it("keeps the new widths for the next gesture", () => {
    const { widths, grab, drag, release } = setup();
    grab("label", 250);
    drag(350);
    release();
    grab("code", 600);
    drag(550);
    release();
    expect(widths.value).toEqual({ label: 350, code: 200, model: 250, status: 250 });
  });

  it("does nothing for a click, which does not move", () => {
    const { onResize, grab, release } = setup();
    grab("label", 250);
    release();
    expect(onResize).not.toHaveBeenCalled();
  });

  it("does nothing when the pointer moves or is released without a grabbed column", () => {
    const { actualWidths, onResize, drag, release } = setup();
    drag(900);
    release();
    expect(actualWidths.value).toEqual({ label: 250, code: 250, model: 250, status: 250 });
    expect(onResize).not.toHaveBeenCalled();
  });

  it("stops at the minimum width of the column, and follows the pointer again when it comes back", () => {
    const { actualWidths, grab, drag } = setup();
    grab("status", 1000);
    drag(100);
    expect(actualWidths.value.status).toBe(196);
    drag(960);
    expect(actualWidths.value.status).toBe(210);
  });

  it("does not widen a column that is already narrower than its minimum", () => {
    const { actualWidths, grab, drag } = setup({ label: 60, code: 250 });
    grab("label", 60);
    drag(20);
    expect(actualWidths.value.label).toBe(60);
    drag(80);
    expect(actualWidths.value.label).toBe(80);
  });

  it("gives the columns their width back when the gesture is interrupted", () => {
    const { actualWidths, onResize, resizedColumn, grab, drag, cancel } = setup();
    grab("label", 250);
    drag(350);
    cancel();
    expect(actualWidths.value).toEqual({ label: 250, code: 250, model: 250, status: 250 });
    expect(resizedColumn.value).toBeNull();
    expect(onResize).not.toHaveBeenCalled();
  });

  it("shows a column that arrives during the gesture, with its own width", () => {
    const { widths, actualWidths, grab, drag } = setup();
    grab("label", 250);
    drag(350);
    widths.value = { label: 200, code: 200, model: 200, status: 200, icon: 200 };
    expect(actualWidths.value).toEqual({ label: 350, code: 250, model: 250, status: 250, icon: 200 });
  });

  it("changes a column by steps, from the keyboard, down to its minimum", () => {
    const { widths, onResize, resizeBy } = setup();
    resizeBy("label", 10);
    expect(onResize).toHaveBeenCalledTimes(1);
    expect(widths.value).toEqual({ label: 260, code: 250, model: 250, status: 250 });
    resizeBy("label", -1000);
    expect(widths.value.label).toBe(100);
  });
});
