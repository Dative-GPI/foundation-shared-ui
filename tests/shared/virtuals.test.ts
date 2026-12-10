import { describe, expect, test } from "vitest";
import { computed, reactive } from "vue";

import { columnLayout, itemsInWindow, rowLayout, virtualItemKey, wrapLayout } from "../../src/shared/foundation-shared-components/utils/virtuals";

describe("virtualItemKey", () => {
  test("takes the item's own key when it has one", () => {
    expect(virtualItemKey({ id: "a" }, "id")).toBe("a");
    expect(virtualItemKey({ code: 12 }, "code")).toBe(12);
  });

  test("gives the same generated key to the same object", () => {
    const item = { label: "A" };
    expect(virtualItemKey(item, "id")).toBe(virtualItemKey(item, "id"));
  });

  test("gives different generated keys to different objects", () => {
    expect(virtualItemKey({ label: "A" }, "id")).not.toBe(virtualItemKey({ label: "A" }, "id"));
  });

  test("computes the key with a function", () => {
    const item = { deviceId: "d1", dataDefinitionId: "dd2" };
    expect(virtualItemKey(item, i => `${i.deviceId}-${i.dataDefinitionId}`)).toBe("d1-dd2");
  });

  test("generates a key when the item's key is null", () => {
    const item = { id: null };
    expect(typeof virtualItemKey(item, "id")).toBe("string");
    expect(virtualItemKey(item, "id")).toBe(virtualItemKey(item, "id"));
  });
});

// Sans identifiant, un item inséré au milieu ne doit pas changer la clé des suivants :
// sinon Vue réutilise leurs éléments pour d'autres items (rendu faux, état interne mélangé).
describe("keys of items without identifier", () => {
  const first = { label: "First" };
  const second = { label: "Second" };
  const third = { label: "Third" };
  const inserted = { label: "Inserted" };

  test("column", () => {
    const before = columnLayout([first, second, third], 50, 0, "id").map(i => i.key);
    const after = columnLayout([first, inserted, second, third], 50, 0, "id").map(i => i.key);
    expect([after[0], after[2], after[3]]).toEqual(before);
    expect(before).not.toContain(after[1]);
  });

  test("row", () => {
    const before = rowLayout([first, second, third], 50, 0, "id").map(i => i.key);
    const after = rowLayout([first, inserted, second, third], 50, 0, "id").map(i => i.key);
    expect([after[0], after[2], after[3]]).toEqual(before);
  });

  test("wrap", () => {
    const before = wrapLayout([first, second, third], 500, 100, 50, 0, "id").map(i => i.key);
    const after = wrapLayout([first, inserted, second, third], 500, 100, 50, 0, "id").map(i => i.key);
    expect([after[0], after[2], after[3]]).toEqual(before);
  });

  test("keys stay the same when the layout is computed again", () => {
    const items = [first, second, third];
    expect(wrapLayout(items, 500, 100, 50, 0, "id").map(i => i.key))
      .toEqual(wrapLayout(items, 800, 100, 50, 0, "id").map(i => i.key));
  });
});

describe("index of each item", () => {
  const items = [{ id: "a" }, { id: "b" }, { id: "c" }];

  test("is its position in the list, whatever the layout", () => {
    expect(columnLayout(items, 50, 0, "id").map(i => i.index)).toEqual([0, 1, 2]);
    expect(rowLayout(items, 50, 0, "id").map(i => i.index)).toEqual([0, 1, 2]);
    expect(wrapLayout(items, 500, 100, 50, 0, "id").map(i => i.index)).toEqual([0, 1, 2]);
  });
});

describe("columnLayout", () => {
  test("stacks items with the gap, sizes from a number", () => {
    const layout = columnLayout([{ id: 1 }, { id: 2 }, { id: 3 }], 50, 10, "id");
    expect(layout.map(i => [i.y, i.height])).toEqual([[0, 50], [60, 50], [120, 50]]);
  });

  test("sizes from a function of the item", () => {
    const items = [{ id: 1, large: true }, { id: 2, large: false }];
    const layout = columnLayout(items, (item: { large: boolean }) => item.large ? 100 : 50, 10, "id");
    expect(layout.map(i => [i.y, i.height])).toEqual([[0, 100], [110, 50]]);
    expect(layout[1].item).toBe(items[1]);
  });

  test("no items, no layout", () => {
    expect(columnLayout([], 50, 10, "id")).toEqual([]);
  });
});

describe("rowLayout", () => {
  test("places items side by side with the gap", () => {
    const layout = rowLayout([{ id: 1, w: 200 }, { id: 2, w: 150 }], (item: { w: number }) => item.w, 10, "id");
    expect(layout.map(i => [i.x, i.width])).toEqual([[0, 200], [210, 150]]);
  });
});

describe("wrapLayout", () => {
  const items = Array.from({ length: 7 }, (_, index) => ({ id: index }));

  test("as many items per row as the width allows, stretched to fill it", () => {
    // 3 × (100 + 10) = 330 ≤ 340 < 4 × 110 : 3 par rangée, (340 - 2 × 10) / 3 = 106,67 px chacun
    const layout = wrapLayout(items, 340, 100, 50, 10, "id");
    expect(layout.map(i => i.y)).toEqual([0, 0, 0, 60, 60, 60, 120]);
    expect(layout[1].x).toBeCloseTo(116.67, 2);
    expect(layout[0].width).toBeCloseTo(106.67, 2);
  });

  test("nothing while the width is unknown", () => {
    expect(wrapLayout(items, 0, 100, 50, 10, "id")).toEqual([]);
  });
});

// La mise en page d'une liste réactive suit la liste comme avant : ajout, retrait, remplacement d'un item, et champ
// modifié sur place que lit une taille ou une clé calculée par une fonction.
describe("layout of a reactive list", () => {
  const heights = (layout: { height: number }[]) => layout.map(i => i.height);

  test("follows an added, removed or replaced item", () => {
    const items = reactive([{ id: "a" }, { id: "b" }]);
    const layout = computed(() => columnLayout(items, 50, 0, "id"));
    expect(layout.value.map(i => i.key)).toEqual(["a", "b"]);
    items.push({ id: "c" });
    expect(layout.value.map(i => i.key)).toEqual(["a", "b", "c"]);
    items.splice(0, 1);
    expect(layout.value.map(i => i.key)).toEqual(["b", "c"]);
    items[0] = { id: "d" };
    expect(layout.value.map(i => i.key)).toEqual(["d", "c"]);
  });

  test("gives a reactive item the same key as its raw object", () => {
    const item = { label: "A" };
    const [fromRaw] = columnLayout([item], 50, 0, "id");
    const [fromReactive] = columnLayout([reactive(item)], 50, 0, "id");
    expect(fromReactive.key).toBe(fromRaw.key);
  });

  test("follows a field changed in place that a size function reads", () => {
    const items = reactive([{ id: "a", large: false }, { id: "b", large: false }]);
    const column = computed(() => columnLayout(items, (item: { large: boolean }) => item.large ? 100 : 50, 0, "id"));
    const row = computed(() => rowLayout(items, (item: { large: boolean }) => item.large ? 100 : 50, 0, "id"));
    expect(heights(column.value)).toEqual([50, 50]);
    items[1].large = true;
    expect(heights(column.value)).toEqual([50, 100]);
    expect(row.value.map(i => i.width)).toEqual([50, 100]);
  });

  test("follows a field changed in place that a key function reads", () => {
    const items = reactive([{ code: "a" }, { code: "b" }]);
    const layout = computed(() => wrapLayout(items, 500, 100, 50, 0, (item: { code: string }) => item.code));
    items[1].code = "c";
    expect(layout.value.map(i => i.key)).toEqual(["a", "c"]);
  });
});

describe("itemsInWindow", () => {
  // Items de 20 px tous les 30 px : 0-20, 30-50, 60-80…
  const items = Array.from({ length: 10 }, (_, index) => ({ start: index * 30, size: 20 }));
  const inWindow = (windowStart: number, windowEnd: number) => itemsInWindow(items, item => item.start, item => item.size, windowStart, windowEnd).map(item => item.start);

  test("the items overlapping the window, the buffer included", () => {
    expect(inWindow(45, 95)).toEqual([30, 60, 90]);
  });

  test("an item only touching the window is not in it", () => {
    expect(inWindow(50, 90)).toEqual([60]);
  });

  test("nothing when the window is outside the items or between two of them", () => {
    expect(inWindow(-100, 0)).toEqual([]);
    expect(inWindow(300, 400)).toEqual([]);
    expect(inWindow(52, 58)).toEqual([]);
    expect(itemsInWindow([], () => 0, () => 0, 0, 100)).toEqual([]);
  });

  test("the same items as checking each one, whatever their sizes", () => {
    let seed = 42;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const layout = columnLayout(Array.from({ length: 2000 }, (_, id) => ({ id })), () => Math.floor(random() * 100), 8, "id");
    for (let i = 0; i < 200; i++) {
      const windowStart = random() * 120000 - 1000;
      const windowEnd = windowStart + random() * 3000;
      const expected = layout.filter(item => item.y + item.height > windowStart && item.y < windowEnd);
      expect(itemsInWindow(layout, item => item.y, item => item.height, windowStart, windowEnd)).toEqual(expected);
    }
  });
});
