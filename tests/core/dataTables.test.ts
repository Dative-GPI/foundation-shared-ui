import { describe, expect, it, vi } from "vitest";
import { ref, type Ref } from "vue";

import type { UpdateUserOrganisationTableDTO, UserOrganisationTableDetails } from "../../src/core/foundation-core-domain/models";
import { useDataTables } from "../../src/core/foundation-core-components/composables/useDataTables";

const label = { columnId: "column-1", text: "Label", value: "label", index: 1, hidden: false };
const code = { columnId: "column-2", text: "Code", value: "code", index: 0, hidden: true };

describe("useDataTables", () => {
  it("saves the place of the columns and the hidden ones, without those the list adds, which the server does not know", async () => {
    const { table, onTableCodeChange, updateTable } = useDataTables();
    const saved = { columns: [label, code], mode: "table", rowsPerPage: 10, sortByKey: null, sortByOrder: null } as unknown as UserOrganisationTableDetails;
    await onTableCodeChange(async () => ref(saved), () => null, "devices");
    table.value!.headers = [...table.value!.headers, { text: "Association", value: "association", index: 2, hidden: false }];

    const update = vi.fn<(id: string, payload: UpdateUserOrganisationTableDTO) => Promise<Ref<UserOrganisationTableDetails>>>(async () => ref(saved));
    const setTable = vi.fn();
    updateTable(update, setTable, "devices");
    expect(update.mock.lastCall?.[1].columns).toEqual([
      { columnId: "column-1", index: 1, hidden: false },
      { columnId: "column-2", index: 0, hidden: true }
    ]);
    // La table, elle, garde la place de toutes ses colonnes jusqu'au rechargement de la page.
    expect(setTable.mock.lastCall?.[1].headers).toHaveLength(3);
  });
});
