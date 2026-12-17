import { describe, expect, it } from "vitest";
import { ref } from "vue";

import { isGroupRow, useTableGroups } from "../../src/shared/foundation-shared-components/composables/useTableGroups";
import type { FSDataTableOrder } from "../../src/shared/foundation-shared-components/models/tables";

interface Device { id: string; model: string }

const device = (id: string, model: string): Device => ({ id, model });

const setup = (initial: (Device | null)[], groupBy: FSDataTableOrder | null = { key: "model", order: "asc" }) => {
  const items = ref(initial);
  const group = ref(groupBy);
  const groups = useTableGroups(() => items.value, () => group.value);
  // Chaque ligne de la grille, lisible : « [A] » pour un séparateur, l'id pour une ligne, « … » pour une ligne attendue.
  const shown = () => groups.rows.value.map(row => isGroupRow(row) ? `[${row.value}]` : row?.id ?? "…");
  return { items, group, ...groups, shown };
};

describe("useTableGroups", () => {
  it("gives the lines themselves when the list is not grouped", () => {
    const { items, rows, itemRange, rowIndex } = setup([device("1", "A")], null);
    expect(rows.value).toBe(items.value);
    expect(itemRange({ first: 2, end: 5 })).toEqual({ first: 2, end: 5 });
    expect(rowIndex(3)).toBe(3);
  });

  it("puts a separator before each group, where the group changes from one line to the next", () => {
    const { shown } = setup([device("1", "A"), device("2", "A"), device("3", "B")]);
    expect(shown()).toEqual(["[A]", "1", "2", "[B]", "3"]);
  });

  it("gives each separator the lines of its group", () => {
    const { rows } = setup([device("1", "A"), device("2", "A"), device("3", "B")]);
    expect(rows.value.filter(isGroupRow).map(({ first, end }) => ({ first, end }))).toEqual([{ first: 0, end: 2 }, { first: 2, end: 3 }]);
  });

  it("compares a line after lines not received yet with the last one received", () => {
    const { shown } = setup([device("1", "A"), null, null, device("4", "A"), null, device("6", "B")]);
    expect(shown()).toEqual(["[A]", "1", "…", "…", "4", "…", "[B]", "6"]);
  });

  it("puts the first separator before the first line received", () => {
    const { shown } = setup([null, device("2", "A")]);
    expect(shown()).toEqual(["…", "[A]", "2"]);
  });

  it("keeps the keys of two groups of the same value apart", () => {
    const { rows } = setup([device("1", "A"), device("2", "B"), device("3", "A")]);
    expect(rows.value.filter(isGroupRow).map(row => row.id)).toEqual(["data-table-group:A:0", "data-table-group:B:0", "data-table-group:A:1"]);
  });

  it("turns the lines shown by the grid into lines of the list, and back", () => {
    const { itemRange, rowIndex } = setup([device("1", "A"), device("2", "A"), device("3", "B"), device("4", "B")]);
    // [A] 1 2 [B] 3 4
    expect(itemRange({ first: 0, end: 3 })).toEqual({ first: 0, end: 2 });
    expect(itemRange({ first: 3, end: 6 })).toEqual({ first: 2, end: 4 });
    expect(itemRange({ first: 4, end: 10 })).toEqual({ first: 2, end: 4 });
    expect([0, 1, 2, 3].map(rowIndex)).toEqual([1, 2, 4, 5]);
  });

  it("follows the list: a line added or moved changes the groups", () => {
    const { items, shown } = setup([device("1", "A"), device("2", "B")]);
    items.value = [device("1", "A"), device("3", "A"), device("2", "B")];
    expect(shown()).toEqual(["[A]", "1", "3", "[B]", "2"]);
  });
});
