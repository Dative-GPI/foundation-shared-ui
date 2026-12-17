import { describe, expect, it, vi } from "vitest";
import { nextTick, ref, shallowRef } from "vue";

import { useClientTable } from "../../src/shared/foundation-shared-components/composables/useClientTable";
import type { FSDataTableColumn } from "../../src/shared/foundation-shared-components/models/tables";

interface Device { id: string; [field: string]: unknown }

const column = (value: string, settings: Partial<FSDataTableColumn> = {}): FSDataTableColumn => ({ text: value, value, index: 0, hidden: false, ...settings });

// Ce que `getMany` donne à une liste : les entités, et s'il attend une réponse. `headers` : les colonnes de la table.
const setup = (headers: FSDataTableColumn[] = []) => {
  const entities = shallowRef<Device[]>([]);
  const fetching = ref(false);
  const respond = async (devices: Device[]) => {
    entities.value = devices;
    fetching.value = false;
    await nextTick();
  };
  const table = useClientTable(entities, fetching, () => headers);
  const ids = () => table.items.value.map(item => item?.id ?? null);
  return { fetching, respond, ids, ...table };
};

describe("useClientTable", () => {
  it("is loading until the first response, even before the request is sent", async () => {
    const { loading, fetching, respond } = setup();
    expect(loading.value).toBe(true);

    fetching.value = true;
    await nextTick();
    expect(loading.value).toBe(true);

    await respond([]);
    expect(loading.value).toBe(false);
  });

  it("notices a response that arrives before the next render", () => {
    const { loading, fetching } = setup();
    fetching.value = true;
    fetching.value = false;
    expect(loading.value).toBe(false);
  });

  it("gives the table every entity", async () => {
    const { items, fetching, respond } = setup();
    fetching.value = true;
    await nextTick();
    await respond([{ id: "a" }, { id: "b" }]);
    expect(items.value).toEqual([{ id: "a" }, { id: "b" }]);
  });

  it("is loading again during a new request", async () => {
    const { loading, fetching, respond } = setup();
    fetching.value = true;
    await nextTick();
    await respond([{ id: "a" }]);

    fetching.value = true;
    expect(loading.value).toBe(true);
  });
});

describe("useClientTable: search", () => {
  const devices: Device[] = [
    { id: "a", label: "Pump 1", code: "X1", model: "M" },
    { id: "b", label: "Valve", code: "PUMP-2", model: "M" },
    { id: "c", label: "Other", code: "Z", model: "pump" }
  ];

  it("finds the rows whose searchable columns contain the search, whatever the case, hidden columns included", async () => {
    const { ids, search, respond, onUpdateSearch } = setup([column("label"), column("code", { hidden: true }), column("model", { searchable: false })]);
    await respond(devices);

    await onUpdateSearch("pUmP");
    expect(search.value).toBe("pUmP");
    expect(ids()).toEqual(["a", "b"]);
  });

  it("does not look in the fields that no column shows, id included", async () => {
    const { ids, respond, onUpdateSearch } = setup([column("label")]);
    await respond(devices);

    await onUpdateSearch("x1");
    expect(ids()).toEqual([]);
    await onUpdateSearch("c");
    expect(ids()).toEqual([]);
  });

  it("looks in every element of a column that holds a list, and in the fields of a path", async () => {
    const { ids, respond, onUpdateSearch } = setup([column("tags"), column("model.label")]);
    await respond([{ id: "a", tags: ["north", "south"], model: { label: "Valve" } }, { id: "b", tags: [], model: null }]);

    await onUpdateSearch("sou");
    expect(ids()).toEqual(["a"]);
    await onUpdateSearch("valve");
    expect(ids()).toEqual(["a"]);
  });

  it("gives every row back when the search is emptied", async () => {
    const { ids, respond, onUpdateSearch } = setup([column("label")]);
    await respond(devices);

    await onUpdateSearch("valve");
    await onUpdateSearch(null);
    expect(ids()).toEqual(["a", "b", "c"]);
  });
});

describe("useClientTable: filters", () => {
  it("offers the values that the rows take in a filterable column, once each and in natural order, — for no value", async () => {
    const { filters, respond } = setup([column("model", { filterable: true }), column("label")]);
    await respond([{ id: "a", model: "Model 10" }, { id: "b", model: "Model 2" }, { id: "c", model: null }, { id: "d", model: "Model 2" }]);

    expect(filters.value).toEqual({
      model: [
        { value: null, text: "—", checked: false },
        { value: "Model 2", text: "Model 2", checked: false },
        { value: "Model 10", text: "Model 10", checked: false }
      ]
    });
  });

  it("offers the values that the list provides, in its order", async () => {
    const fixedFilters = [{ value: "m2", text: "Model 2" }, { value: "m1", text: "Model 1" }];
    const { filters, respond } = setup([column("model", { filterable: true, fixedFilters })]);
    await respond([{ id: "a", model: "m1" }]);

    expect(filters.value.model.map(({ value }) => value)).toEqual(["m2", "m1"]);
  });

  it("keeps only the rows of the checked values, every row when none is, and remembers them when the rows change", async () => {
    const { ids, filters, respond, onUpdateFilters } = setup([column("model", { filterable: true })]);
    await respond([{ id: "a", model: "M1" }, { id: "b", model: "M2" }, { id: "c", model: null }]);
    expect(ids()).toEqual(["a", "b", "c"]);

    await onUpdateFilters({ model: filters.value.model.map(option => ({ ...option, checked: option.value === "M1" || option.value === null })) });
    expect(ids()).toEqual(["a", "c"]);
    expect(filters.value.model.map(({ checked }) => checked)).toEqual([true, true, false]);

    await respond([{ id: "d", model: "M2" }, { id: "e", model: "M1" }]);
    expect(ids()).toEqual(["e"]);

    await onUpdateFilters({ model: filters.value.model.map(option => ({ ...option, checked: false })) });
    expect(ids()).toEqual(["d", "e"]);
  });

  it("forgets a checked value that no row takes any more: the column filters nothing", async () => {
    const { ids, filters, respond, onUpdateFilters } = setup([column("model", { filterable: true })]);
    await respond([{ id: "a", model: "M1" }, { id: "b", model: "M2" }]);
    await onUpdateFilters({ model: filters.value.model.map(option => ({ ...option, checked: option.value === "M1" })) });

    await respond([{ id: "b", model: "M2" }, { id: "c", model: "M3" }]);
    expect(ids()).toEqual(["b", "c"]);
  });

  it("keeps a row when one element of its list is checked, and counts an empty list as no value", async () => {
    const { ids, filters, respond, onUpdateFilters } = setup([column("tags", { filterable: true })]);
    await respond([{ id: "a", tags: ["north", "south"] }, { id: "b", tags: ["north"] }, { id: "c", tags: [] }]);

    expect(filters.value.tags.map(({ text }) => text)).toEqual(["—", "north", "south"]);
    await onUpdateFilters({ tags: filters.value.tags.map(option => ({ ...option, checked: option.value === "south" })) });
    expect(ids()).toEqual(["a"]);
  });

  it("filters with the functions of the column: innerValue, methodFilter, methodFilterRaw", async () => {
    const status = column("status", { filterable: true, innerValue: (value: { code: string }) => value.code });
    const { ids, filters, respond, onUpdateFilters } = setup([status]);
    await respond([{ id: "a", status: { code: "ok" } }, { id: "b", status: { code: "ko" } }]);
    expect(filters.value.status.map(({ value }) => value)).toEqual(["ko", "ok"]);
    await onUpdateFilters({ status: filters.value.status.map(option => ({ ...option, checked: option.value === "ok" })) });
    expect(ids()).toEqual(["a"]);

    const methodFilter = vi.fn((value: unknown, property: unknown) => value === "big" ? Number(property) > 10 : Number(property) <= 10);
    const size = setup([column("size", { filterable: true, fixedFilters: [{ value: "small", text: "Small" }, { value: "big", text: "Big" }], methodFilter })]);
    await size.respond([{ id: "a", size: 5 }, { id: "b", size: 50 }]);
    await size.onUpdateFilters({ size: size.filters.value.size.map(option => ({ ...option, checked: option.value === "big" })) });
    expect(size.ids()).toEqual(["b"]);
    expect(methodFilter).toHaveBeenCalledWith("big", 50);

    const methodFilterRaw = (modelId: unknown, row: Device) => row.modelId === modelId;
    const model = setup([column("modelLabel", { filterable: true, fixedFilters: [{ value: "1", text: "Model 1" }, { value: "2", text: "Model 2" }], methodFilterRaw })]);
    await model.respond([{ id: "a", modelId: "1", modelLabel: "Model 1" }, { id: "b", modelId: "2", modelLabel: "Model 2" }]);
    await model.onUpdateFilters({ modelLabel: model.filters.value.modelLabel.map(option => ({ ...option, checked: option.value === "2" })) });
    expect(model.ids()).toEqual(["b"]);
  });
});

describe("useClientTable: sort", () => {
  const devices: Device[] = [{ id: "a", label: "Device 10" }, { id: "b", label: "Device 2" }, { id: "c", label: "Device 1" }, { id: "d", label: "Device 2" }];

  it("sorts the rows by a column in natural order, up then down, equal rows keeping their order", async () => {
    const { ids, sortBy, respond, onUpdateSortBy } = setup([column("label", { sortable: true })]);
    await respond(devices);

    await onUpdateSortBy({ key: "label", order: "asc" });
    expect(sortBy.value).toEqual({ key: "label", order: "asc" });
    expect(ids()).toEqual(["c", "b", "d", "a"]);
    await onUpdateSortBy({ key: "label", order: "desc" });
    expect(ids()).toEqual(["a", "b", "d", "c"]);
    await onUpdateSortBy(null);
    expect(ids()).toEqual(["a", "b", "c", "d"]);
  });

  it("compares the values with the sort of the column, or the rows with its sortRaw", async () => {
    const byLength = setup([column("label", { sortable: true, sort: (a: string, b: string) => a.length - b.length })]);
    await byLength.respond([{ id: "a", label: "aaa" }, { id: "b", label: "b" }, { id: "c", label: "cc" }]);
    await byLength.onUpdateSortBy({ key: "label", order: "asc" });
    expect(byLength.ids()).toEqual(["b", "c", "a"]);

    const byRank = setup([column("label", { sortable: true, sortRaw: (a: Device, b: Device) => Number(a.rank) - Number(b.rank) })]);
    await byRank.respond([{ id: "a", label: "x", rank: 3 }, { id: "b", label: "y", rank: 1 }]);
    await byRank.onUpdateSortBy({ key: "label", order: "desc" });
    expect(byRank.ids()).toEqual(["a", "b"]);
  });

  it("does not sort the rows again at each keystroke of a search", async () => {
    const sort = vi.fn((a: string, b: string) => a.localeCompare(b));
    const { ids, respond, onUpdateSortBy, onUpdateSearch } = setup([column("label", { sortable: true, sort })]);
    await respond(devices);
    await onUpdateSortBy({ key: "label", order: "asc" });
    expect(ids()).toHaveLength(4);
    const comparisons = sort.mock.calls.length;

    await onUpdateSearch("device 1");
    expect(ids()).toEqual(["c", "a"]);
    expect(sort).toHaveBeenCalledTimes(comparisons);
  });

  it("searches, filters and sorts together", async () => {
    const { ids, filters, respond, onUpdateSearch, onUpdateFilters, onUpdateSortBy } = setup([column("label", { sortable: true }), column("model", { filterable: true })]);
    await respond([{ id: "a", label: "Pump 2", model: "M1" }, { id: "b", label: "Pump 1", model: "M1" }, { id: "c", label: "Pump 3", model: "M2" }, { id: "d", label: "Valve", model: "M1" }]);

    await onUpdateSearch("pump");
    await onUpdateFilters({ model: filters.value.model.map(option => ({ ...option, checked: option.value === "M1" })) });
    await onUpdateSortBy({ key: "label", order: "asc" });
    expect(ids()).toEqual(["b", "a"]);
  });
});

describe("useClientTable: select all and notifications", () => {
  const devices = (count: number): Device[] => Array.from({ length: count }, (_, index) => ({ id: `${index}`, label: `Device ${index}`, model: index % 2 === 0 ? "M1" : "M2" }));

  it("selects the rows that the search and the filters keep, in their order", async () => {
    const { filters, respond, onUpdateSearch, onUpdateFilters, onUpdateSortBy, selectAll } = setup([column("label", { sortable: true }), column("model", { filterable: true })]);
    await respond(devices(30));
    await onUpdateSearch("device 1");
    await onUpdateFilters({ model: filters.value.model.map(option => ({ ...option, checked: option.value === "M1" })) });
    await onUpdateSortBy({ key: "label", order: "desc" });

    await expect(selectAll()).resolves.toEqual(["18", "16", "14", "12", "10"]);
  });

  it("selects up to 500 rows, and refuses more", async () => {
    const { respond, onUpdateSearch, selectAll } = setup([column("label")]);
    await respond(devices(501));
    await expect(selectAll()).rejects.toThrow("500");

    await onUpdateSearch("device 5");
    await expect(selectAll()).resolves.toHaveLength(12);
  });

  it("searches, filters and sorts the entities that a notification replaces or removes", async () => {
    const { ids, fetching, respond, onUpdateSortBy } = setup([column("label", { sortable: true })]);
    const entities = [{ id: "a", label: "Pump 1" }, { id: "b", label: "Pump 2" }, { id: "c", label: "Pump 3" }];
    await respond(entities);
    await onUpdateSortBy({ key: "label", order: "asc" });

    // Bones remplace le tableau à chaque notification, sans toucher aux autres entités.
    await respond([{ id: "a", label: "Pump 9" }, entities[2]]);
    expect(ids()).toEqual(["c", "a"]);
    expect(fetching.value).toBe(false);
  });
});

describe("useClientTable: groups", () => {
  const devices: Device[] = [
    { id: "a", model: "M2", label: "Device 3" },
    { id: "b", model: "M1", label: "Device 2" },
    { id: "c", model: "M2", label: "Device 1" },
    { id: "d", model: "M1", label: "Device 10" }
  ];

  it("sorts the rows by group, up when the group has no order, the rows of a group keeping their order", async () => {
    const { ids, groupBy, respond, onUpdateGroupBy } = setup([column("label", { sortable: true })]);
    await respond(devices);

    await onUpdateGroupBy({ key: "model", order: null });
    expect(groupBy.value).toEqual({ key: "model", order: null });
    expect(ids()).toEqual(["b", "d", "a", "c"]);
    await onUpdateGroupBy({ key: "model", order: "desc" });
    expect(ids()).toEqual(["a", "c", "b", "d"]);
  });

  it("sorts the rows of each group by the sort of the user", async () => {
    const { ids, respond, onUpdateGroupBy, onUpdateSortBy } = setup([column("label", { sortable: true })]);
    await respond(devices);
    await onUpdateGroupBy({ key: "model", order: "asc" });

    await onUpdateSortBy({ key: "label", order: "desc" });
    expect(ids()).toEqual(["d", "b", "a", "c"]);
  });

  it("sorts the group with the sort of its column, when the table has it", async () => {
    const reversed = (a: string, b: string) => b.localeCompare(a);
    const { ids, respond, onUpdateGroupBy } = setup([column("model", { sort: reversed })]);
    await respond(devices);

    await onUpdateGroupBy({ key: "model", order: "asc" });
    expect(ids()).toEqual(["a", "c", "b", "d"]);
  });
});
