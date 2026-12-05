import { describe, expectTypeOf, it } from "vitest";
import type { RouteLocationRaw } from "vue-router";

import type FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import type FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import type FSLink from "@dative-gpi/foundation-shared-components/components/FSLink.vue";
import type FSRouterLink from "@dative-gpi/foundation-shared-components/components/FSRouterLink.vue";
import type FSTile from "@dative-gpi/foundation-shared-components/components/tiles/FSTile.vue";

// Public props as a consumer's template sees them.
type PropsOf<T extends abstract new (...args: any) => any> = InstanceType<T>["$props"];

// A router target is anything `router.push` and `<RouterLink :to>` take: a path string, a named route
// with params, a location object (RouteLocationRaw), not the resolved `RouteLocation` the router builds.
describe("router targets accept a RouteLocationRaw", () => {
  it("to", () => {
    expectTypeOf<RouteLocationRaw>().toExtend<PropsOf<typeof FSButton>["to"]>();
    expectTypeOf<RouteLocationRaw>().toExtend<PropsOf<typeof FSCard>["to"]>();
    expectTypeOf<RouteLocationRaw>().toExtend<PropsOf<typeof FSLink>["to"]>();
    expectTypeOf<RouteLocationRaw>().toExtend<PropsOf<typeof FSRouterLink>["to"]>();
    expectTypeOf<RouteLocationRaw>().toExtend<PropsOf<typeof FSTile>["to"]>();
  });
});
