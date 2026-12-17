import { describe, expect, it } from "vitest";
import { ref } from "vue";

import { useTableColumns } from "../../src/shared/foundation-shared-components/composables/useTableColumns";
import type { FSDataTableColumn } from "../../src/shared/foundation-shared-components/models/tables";

const label: FSDataTableColumn = { text: "Label", value: "label", index: 1, hidden: false };
const code: FSDataTableColumn = { text: "Code", value: "code", index: 2, hidden: false, width: 160 };
const model: FSDataTableColumn = { text: "Model", value: "model", index: 0, hidden: false };

// Les colonnes que la liste donne à sa table, et qu'elle peut changer ensuite.
const setup = (initial: FSDataTableColumn[]) => {
  const headers = ref(initial);
  const table = useTableColumns(() => headers.value);
  return { headers, ...table, shown: () => table.columns.value.map(column => column.value) };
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

  it("names the slot of their cells, in the grid and in the table", () => {
    const { columns } = setup([code]);
    expect(columns.value[0]).toMatchObject({ text: "Code", cellSlot: "cell.code", itemSlot: "item.code" });
  });

  it("follows the headers: a column moved or hidden changes place or disappears", () => {
    const { headers, shown } = setup([label, code, model]);
    headers.value = [label, { ...code, index: -1 }, { ...model, hidden: true }];
    expect(shown()).toEqual(["code", "label"]);
  });

  it("says which columns are first and last, and names their header slot", () => {
    const { columns } = setup([label, code, model]);
    expect(columns.value.map(({ isFirst, isLast, headerSlot }) => ({ isFirst, isLast, headerSlot }))).toEqual([
      { isFirst: true, isLast: false, headerSlot: "header.model" },
      { isFirst: false, isLast: false, headerSlot: "header.label" },
      { isFirst: false, isLast: true, headerSlot: "header.code" }
    ]);
  });

  it("lists the hidden columns in the order of their index", () => {
    const { hiddenHeaders } = setup([{ ...label, hidden: true }, code, { ...model, hidden: true }]);
    expect(hiddenHeaders.value.map(header => header.value)).toEqual(["model", "label"]);
  });

  it("hides and shows a column, numbering the columns from 0, without changing the headers it received", () => {
    const { headers, hide, show } = setup([label, code, model]);
    expect(hide("label")).toEqual([{ ...model, index: 0 }, { ...label, index: 1, hidden: true }, { ...code, index: 2 }]);
    headers.value = hide("label");
    expect(show("label")).toEqual([{ ...model, index: 0 }, { ...label, index: 1 }, { ...code, index: 2 }]);
    expect(label.hidden).toBe(false);
  });

  it("moves a column to the left or to the right of its shown neighbour", () => {
    const { headers, move, shown } = setup([label, code, model]);
    headers.value = move("label", -1);
    expect(shown()).toEqual(["label", "model", "code"]);
    headers.value = move("model", 1);
    expect(shown()).toEqual(["label", "code", "model"]);
  });

  it("moves a column past a hidden one: the move always shows", () => {
    const { headers, move, shown } = setup([{ ...label, index: 2 }, { ...code, index: 1, hidden: true }, model]);
    headers.value = move("model", 1);
    expect(shown()).toEqual(["label", "model"]);
    expect(headers.value.map(header => header.value)).toEqual(["label", "code", "model"]);
  });

  it("does not move the first column to the left, nor the last one to the right", () => {
    const { move } = setup([label, code, model]);
    expect(move("model", -1).map(header => header.value)).toEqual(["model", "label", "code"]);
    expect(move("code", 1).map(header => header.value)).toEqual(["model", "label", "code"]);
  });
});
