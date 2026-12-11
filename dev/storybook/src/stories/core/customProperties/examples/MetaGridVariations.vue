<template>
  <FSMetaGrid
    :items="items"
    :customProperties="customProperties"
    :meta="meta"
  >
    <template
      #header="{ item }"
    >
      <FSText>
        {{ item.label }}
      </FSText>
    </template>
    <template
      #item-end="{ item }"
    >
      <FSText>
        {{ item.value }}
      </FSText>
    </template>
    <template
      #header.permission1
    >
      <FSIcon>
        mdi-check-circle
      </FSIcon>
    </template>
    <template
      #item-end.permission1
    >
      <FSIcon>
        mdi-check-circle
      </FSIcon>
    </template>
  </FSMetaGrid>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { FilterType, PropertyDataType, PropertyEntity } from "@dative-gpi/foundation-shared-domain/enums";
import { CustomPropertyInfos } from "@dative-gpi/foundation-core-domain/models";

const items = [
  { label: "Permission 1", code: "permission1", value: "1", hideDefault: false },
  { label: "Permission 2", code: "permission2", value: "2", hideDefault: false },
  { label: "Permission 3", code: "permission3", value: "3", hideDefault: false },
  { label: "Permission 4", code: "permission4", value: "4", hideDefault: false },
  { label: "Permission 5", code: "permission5", value: "5", hideDefault: true },
  { label: "CustomString", code: "meta.property1", value: "", hideDefault: false },
  { label: "CustomIcon", code: "meta.property2", value: "", hideDefault: true }
];

const colorMap = [{
  priority: 2,
  filterType: FilterType.Equal,
  filterValues: ["Bingo"],
  color: "#00FF00"
}, {
  priority: 1,
  filterType: FilterType.None,
  filterValues: [],
  color: "#FF0000"
}];

const customProperties = [{
  id: "3",
  code: "property1",
  label: "CustomString",
  dataType: PropertyDataType.String
}, {
  id: "2",
  code: "property2",
  label: "CustomIcon",
  dataType: PropertyDataType.Icon
}].map((property) => new CustomPropertyInfos({
  ...property,
  categoryLabel: "Category",
  index: 0,
  entity: PropertyEntity.DeviceOrganisation,
  readOnlyCore: false,
  readOnlyAdmin: false,
  defaultValue: "",
  history: false,
  historySize: 0,
  colorful: true,
  colorMap,
  useOnlyAllowedValues: false,
  allowedValues: {}
}));

const meta = {
  property1: "meta1",
  property2: "mdi-ab-testing"
};

export default defineComponent({
  name: "MetaGridVariations",
  setup() {
    return {
      customProperties,
      items,
      meta
    };
  }
});
</script>
