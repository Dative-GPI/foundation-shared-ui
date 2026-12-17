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
});
