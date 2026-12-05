import { describe, expectTypeOf, it } from "vitest";

import type { DashboardShallowDatePresetInfos } from "@dative-gpi/foundation-core-domain/models";
import type { useAddress } from "@dative-gpi/foundation-shared-components/composables/useAddress";

import type FSMapMarker from "@dative-gpi/foundation-shared-components/components/map/FSMapMarker.vue";

// The packages are published as TypeScript sources: an application compiles them with its own tsconfig, without
// this repository's `@/*` path, its ambient `.d.ts` files or its automatic `@types` packages. This project has
// none of them either (see tests/tsconfig.json), so a module that relies on one fails `npm run type-check` here.
describe("modules type-check with a consumer's tsconfig", () => {
  it("core-domain imports shared-domain by its package name, not by this repository's `@/` path", () => {
    expectTypeOf<DashboardShallowDatePresetInfos["autoRefresh"]>().not.toBeAny();
  });

  it("useAddress declares the window.initMap it awaits", () => {
    expectTypeOf<ReturnType<typeof useAddress>["reverseSearch"]>().toBeFunction();
  });

  it("FSMapMarker loads the leaflet.markercluster types it uses", () => {
    expectTypeOf<InstanceType<typeof FSMapMarker>["$props"]>().not.toBeAny();
  });
});
