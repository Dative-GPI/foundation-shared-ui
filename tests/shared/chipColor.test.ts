import { describe, expectTypeOf, it } from "vitest";

import type { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import type FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";

// Public props as a consumer's template sees them.
type PropsOf<T extends abstract new (...args: any) => any> = InstanceType<T>["$props"];

describe("FSChip.color", () => {
  it("takes a ColorEnum or any color string, such as an entity's own color", () => {
    expectTypeOf<ColorEnum>().toExtend<PropsOf<typeof FSChip>["color"]>();
    expectTypeOf<string>().toExtend<PropsOf<typeof FSChip>["color"]>();
  });

  it("takes an array of colors for the gradient variant, like FSCard", () => {
    expectTypeOf<(ColorEnum | string)[]>().toExtend<PropsOf<typeof FSChip>["color"]>();
  });
});
