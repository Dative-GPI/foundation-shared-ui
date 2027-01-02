import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import { useTableColumns } from "../../src/shared/foundation-shared-components/composables/useTableColumns";
import type { FSDataTableColumn } from "../../src/shared/foundation-shared-components/models/tables";
import { TABLE_CELL_PADDING, TABLE_COLUMN_MIN_WIDTH } from "../../src/shared/foundation-shared-components/utils/tables";
import type { ColumnWidths } from "../../src/shared/foundation-shared-components/utils/virtuals";

// Lire une largeur (`"80px"`) demande la taille de la fenêtre, que Node n'a pas.
vi.mock("../../src/shared/foundation-shared-components/composables/useBreakpoints", () => ({
  useBreakpoints: () => ({ isMobileSized: { value: false }, isExtraSmall: { value: false } })
}));

const label: FSDataTableColumn = { text: "Label", value: "label", index: 1, hidden: false };
const code: FSDataTableColumn = { text: "Code", value: "code", index: 2, hidden: false, width: 160 };
const model: FSDataTableColumn = { text: "Model", value: "model", index: 0, hidden: false };

// Les colonnes que la liste donne à sa table, et qu'elle peut changer ensuite ; les largeurs que l'utilisateur choisit.
const setup = (initial: FSDataTableColumn[]) => {
  const headers = ref(initial);
  const widths = ref<ColumnWidths>({});
  const table = useTableColumns(() => headers.value, () => widths.value);
  return { headers, widths, ...table, shown: () => table.columns.value.map(column => column.value) };
};

describe("useTableColumns", () => {
  it("gives the columns in the order of their index, and leaves the headers as they are", () => {
    const { headers, shown } = setup([label, code, model]);
    expect(shown()).toEqual(["model", "label", "code"]);
    expect(headers.value).toEqual([label, code, model]);
  });

  it("leaves out the hidden columns, and those that show no field", () => {
    const { shown } = setup([label, { ...code, hidden: true }, { ...model, value: null }]);
    expect(shown()).toEqual(["label"]);
  });

  it("shares the remaining width between the columns that have none", () => {
    const { columns } = setup([label, code]);
    expect(columns.value.map(({ width, grow }) => ({ width, grow }))).toEqual([{ grow: true }, { width: 160, grow: false }]);
  });

  it("adds the margins of a cell to the width of its content, without stretching the column", () => {
    const { columns } = setup([label, { ...code, contentWidth: 200 }]);
    expect(columns.value[1]).toMatchObject({ width: 200 + 2 * TABLE_CELL_PADDING, grow: false });
  });

  it("keeps room for the header when the content is narrow", () => {
    const { columns } = setup([{ ...label, contentWidth: 26 }]);
    expect(columns.value[0]).toMatchObject({ width: TABLE_COLUMN_MIN_WIDTH, grow: false });
  });

  it("gives a column the width the user has chosen, in place of its own, and no longer stretches it", () => {
    const { columns, widths } = setup([label, code, { ...model, index: 3, contentWidth: 200 }]);
    widths.value = { label: 320, code: 150, model: 260 };
    expect(columns.value.map(({ width, grow }) => ({ width, grow }))).toEqual([
      { width: 320, grow: false },
      { width: 150, grow: false },
      { width: 260, grow: false }
    ]);
  });

  it("keeps the own width of a column the user has not resized", () => {
    const { columns, widths } = setup([label, code]);
    widths.value = { label: 320 };
    expect(columns.value[1]).toMatchObject({ width: 160, grow: false });
  });

  it("widens a column again when its content outgrows the width the user has chosen", () => {
    const { headers, columns, widths } = setup([{ ...label, contentWidth: 150 }]);
    widths.value = { label: 180 };
    expect(columns.value[0].width).toBe(180);
    headers.value = [{ ...label, contentWidth: 240 }];
    expect(columns.value[0].width).toBe(240 + 2 * TABLE_CELL_PADDING);
  });

  it("lets the user narrow a column down to the room of its header, or to its own width when it is narrower", () => {
    const { columns } = setup([label, code, { ...model, index: 3, width: 56 }, { ...model, value: "status", index: 4, width: "80px" }]);
    expect(columns.value.map(({ resizable, minWidth }) => ({ resizable, minWidth }))).toEqual([
      { resizable: true, minWidth: TABLE_COLUMN_MIN_WIDTH },
      { resizable: true, minWidth: TABLE_COLUMN_MIN_WIDTH },
      { resizable: true, minWidth: 56 },
      { resizable: true, minWidth: 80 }
    ]);
  });

  it("does not let the user cut a content whose width is known", () => {
    const { columns } = setup([{ ...label, contentWidth: 200 }, { ...code, contentWidth: 26 }]);
    expect(columns.value.map(({ minWidth }) => minWidth)).toEqual([200 + 2 * TABLE_CELL_PADDING, TABLE_COLUMN_MIN_WIDTH]);
  });

  it("keeps the room its content needs to be read, whether the table lacks width or the user narrows the column", () => {
    const { columns, widths } = setup([label, { ...model, minContentWidth: 216 }]);
    expect(columns.value[0]).toMatchObject({ grow: true, minWidth: 216 + 2 * TABLE_CELL_PADDING });
    widths.value = { model: 120 };
    expect(columns.value[0]).toMatchObject({ grow: false, width: 216 + 2 * TABLE_CELL_PADDING });
  });

  it("names the slot of their cells, in the grid and in the table", () => {
    const { columns } = setup([code]);
    expect(columns.value[0]).toMatchObject({ text: "Code", cellSlot: "cell.code", itemSlot: "item.code" });
  });

  it("follows the headers: a column moved or hidden changes place or disappears", () => {
    const { headers, shown } = setup([label, code, model]);
    headers.value = [label, { ...code, index: -1 }, { ...model, hidden: true }];
    expect(shown()).toEqual(["code", "label"]);
  });

  it("says which column is first, and names their header slot", () => {
    const { columns } = setup([label, code, model]);
    expect(columns.value.map(({ isFirst, headerSlot }) => ({ isFirst, headerSlot }))).toEqual([
      { isFirst: true, headerSlot: "header.model" },
      { isFirst: false, headerSlot: "header.label" },
      { isFirst: false, headerSlot: "header.code" }
    ]);
  });

  it("lets the user move and hide every column, except those the list keeps and the last one shown", () => {
    const { headers, columns } = setup([{ ...label, hideable: false }, code, { ...model, movable: false }]);
    expect(columns.value.map(({ value, movable, hideable }) => ({ value, movable, hideable }))).toEqual([
      { value: "model", movable: false, hideable: true },
      { value: "label", movable: true, hideable: false },
      { value: "code", movable: true, hideable: true }
    ]);
    headers.value = [code];
    expect(columns.value[0].hideable).toBe(false);
  });

  it("keeps a column that does not move at the head of the table, whatever its index", () => {
    const { shown, moveColumn } = setup([label, { ...code, movable: false }, model]);
    expect(shown()).toEqual(["code", "model", "label"]);
    expect(moveColumn({ column: "label", before: "model" }).map(({ value, index }) => [value, index])).toEqual([["code", 0], ["label", 1], ["model", 2]]);
  });

  it("moves a column before another, or to the end, and numbers the columns from 0, without changing the headers it received", () => {
    const { headers, shown, moveColumn } = setup([label, code, model]);
    expect(moveColumn({ column: "code", before: "model" })).toEqual([{ ...code, index: 0 }, { ...model, index: 1 }, { ...label, index: 2 }]);
    expect(headers.value).toEqual([label, code, model]);
    headers.value = moveColumn({ column: "model", before: null });
    expect(shown()).toEqual(["label", "code", "model"]);
  });

  it("leaves a hidden column at its place among the others when one moves", () => {
    const { headers, shown, moveColumn, showColumns } = setup([model, { ...label, hidden: true }, code, { text: "Status", value: "status", index: 3, hidden: true }]);
    headers.value = moveColumn({ column: "model", before: null });
    expect(shown()).toEqual(["code", "model"]);
    headers.value = showColumns(["label", "status"]);
    expect(shown()).toEqual(["label", "code", "model", "status"]);
  });

  it("hides a column, lists the hidden ones by name, and shows them again at their place", () => {
    const { headers, shown, hiddenColumns, hideColumn, showColumns } = setup([label, { ...code, text: null }, model]);
    headers.value = hideColumn("label");
    headers.value = hideColumn("code");
    expect(shown()).toEqual(["model"]);
    expect(hiddenColumns.value).toEqual([{ key: "label", title: "Label" }, { key: "code", title: "code" }]);
    headers.value = showColumns(["label"]);
    expect(shown()).toEqual(["model", "label"]);
    expect(label.hidden).toBe(false);
  });
});
