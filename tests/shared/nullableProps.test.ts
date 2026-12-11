import { describe, expectTypeOf, it } from "vitest";

import type { AggregationType } from "@dative-gpi/foundation-shared-domain/enums";
import type { DashboardOrganisationTypeFilters, FolderFilters, GroupFilters } from "@dative-gpi/foundation-core-domain/models";
import type { RouteLocationRaw } from "vue-router";
import type { ColorBase, FSDeviceConnectivity, FSDeviceStatusGroup, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";

import type FSAggregationSelector from "@dative-gpi/foundation-shared-components/components/selects/chartSelectors/FSAggregationSelector.vue";
import type FSDeviceOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDeviceOrganisationTileUI.vue";
import type FSStatusRichCard from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSStatusRichCard.vue";
import type FSRadioGroup from "@dative-gpi/foundation-shared-components/components/FSRadioGroup.vue";
import type FSTimeStepField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeStepField.vue";
import type FSClosableSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSClosableSearchField.vue";
import type FSCommentField from "@dative-gpi/foundation-shared-components/components/fields/FSCommentField.vue";
import type FSCommentTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSCommentTileUI.vue";
import type FSBaseFoldersList from "@dative-gpi/foundation-core-components/components/lists/folders/FSBaseFoldersList.vue";
import type FSBaseDashboardOrganisationTypesList from "@dative-gpi/foundation-core-components/components/lists/dashboardOrganisationTypes/FSBaseDashboardOrganisationTypesList.vue";
import type FSBaseGroupsList from "@dative-gpi/foundation-core-components/components/lists/groups/FSBaseGroupsList.vue";
import type FSWorstAlertCard from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSWorstAlertCard.vue";
import type FSDataTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSDataTableUI.vue";
import type FSIconCard from "@dative-gpi/foundation-shared-components/components/FSIconCard.vue";
import type FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";
import type FSUserTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSUserTileUI.vue";
import type FSGroupingTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSGroupingTileUI.vue";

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

  it("FSStatusRichCard.statusGroup is optional and accepts null", () => {
    expectTypeOf<FSDeviceStatusGroup | null>().toExtend<PropsOf<typeof FSStatusRichCard>["statusGroup"]>();
    expectTypeOf<{ modelStatus: FSModelStatus }>().toExtend<PropsOf<typeof FSStatusRichCard>>();
  });

  // Without an icon, the field is not closable from its icon.
  it("FSClosableSearchField.appendInnerIcon", () => {
    expectTypeOf<string | null>().toExtend<PropsOf<typeof FSClosableSearchField>["appendInnerIcon"]>();
  });

  it("FSCommentTileUI.comment", () => {
    expectTypeOf<string | null>().toExtend<PropsOf<typeof FSCommentTileUI>["comment"]>();
  });

  it("FSCommentField.text", () => {
    expectTypeOf<string | null>().toExtend<PropsOf<typeof FSCommentField>["text"]>();
  });

  // Without filters, the list loads everything.
  it("FSBaseFoldersList.foldersFilters", () => {
    expectTypeOf<FolderFilters | null>().toExtend<PropsOf<typeof FSBaseFoldersList>["foldersFilters"]>();
  });

  it("FSBaseDashboardOrganisationTypesList.dashboardOrganisationTypeFilters", () => {
    expectTypeOf<DashboardOrganisationTypeFilters | null>().toExtend<PropsOf<typeof FSBaseDashboardOrganisationTypesList>["dashboardOrganisationTypeFilters"]>();
  });

  // Not found yet (device not loaded) or no longer (status deleted): the card renders nothing.
  it("FSStatusRichCard.modelStatus is optional and accepts null", () => {
    expectTypeOf<FSModelStatus | null>().toExtend<PropsOf<typeof FSStatusRichCard>["modelStatus"]>();
    expectTypeOf<{}>().toExtend<PropsOf<typeof FSStatusRichCard>>();
  });
});

// A prop whose default is null is null until a value is given: its type says so (ESLint null-default-props).
describe("props whose default is null accept null", () => {
  it("FSBaseGroupsList.groupsFilters (a list without filters)", () => {
    expectTypeOf<GroupFilters | null>().toExtend<PropsOf<typeof FSBaseGroupsList>["groupsFilters"]>();
  });

  it("FSWorstAlertCard.alertTo (a function, or no link)", () => {
    expectTypeOf<((alertId: string) => RouteLocationRaw) | null>().toExtend<PropsOf<typeof FSWorstAlertCard>["alertTo"]>();
  });

  it("FSDataTableUI.rowColor", () => {
    expectTypeOf<((item: any) => ColorBase) | null>().toExtend<PropsOf<typeof FSDataTableUI>["rowColor"]>();
  });

  it("FSIconCard.iconColor", () => {
    expectTypeOf<ColorBase | null>().toExtend<PropsOf<typeof FSIconCard>["iconColor"]>();
  });

  it("FSTextField.messages", () => {
    expectTypeOf<string[] | null>().toExtend<PropsOf<typeof FSTextField>["messages"]>();
  });

  it("FSUserTileUI.phoneNumber", () => {
    expectTypeOf<string | null>().toExtend<PropsOf<typeof FSUserTileUI>["phoneNumber"]>();
  });

  it("FSGroupingTileUI.subgroupingCount", () => {
    expectTypeOf<number | null>().toExtend<PropsOf<typeof FSGroupingTileUI>["subgroupingCount"]>();
  });
});
