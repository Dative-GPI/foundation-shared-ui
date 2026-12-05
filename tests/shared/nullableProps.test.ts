import { describe, expectTypeOf, it } from "vitest";

import type { AggregationType } from "@dative-gpi/foundation-shared-domain/enums";
import type { FSDeviceConnectivity } from "@dative-gpi/foundation-shared-components/models";

import type FSAggregationSelector from "@dative-gpi/foundation-shared-components/components/selects/chartSelectors/FSAggregationSelector.vue";
import type FSDeviceOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDeviceOrganisationTileUI.vue";
import type FSRadioGroup from "@dative-gpi/foundation-shared-components/components/FSRadioGroup.vue";
import type FSTimeStepField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeStepField.vue";

// Public props as a consumer's template sees them. `null` is how the library says "no value"
// (.claude/rules/components.md): a prop that holds an optional value must accept it.
type PropsOf<T extends abstract new (...args: any) => any> = InstanceType<T>["$props"];

describe("props that hold an optional value accept null", () => {
  it("FSAggregationSelector.modelValue", () => {
    expectTypeOf<AggregationType | null>().toExtend<PropsOf<typeof FSAggregationSelector>["modelValue"]>();
  });

  it("FSRadioGroup.modelValue", () => {
    expectTypeOf<number | null>().toExtend<PropsOf<typeof FSRadioGroup>["modelValue"]>();
  });

  it("FSDeviceOrganisationTileUI.deviceConnectivity", () => {
    expectTypeOf<FSDeviceConnectivity | null>().toExtend<PropsOf<typeof FSDeviceOrganisationTileUI>["deviceConnectivity"]>();
  });

  it("FSTimeStepField.modelValue is optional", () => {
    expectTypeOf<{ label: string }>().toExtend<PropsOf<typeof FSTimeStepField>>();
  });
});
