<template>
  <FSCol
    gap="16px"
  >
    <FSCard
      height="100"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-scroll", "Above the scrolling area") }}
      </FSText>
    </FSCard>
    <FSFadeOut
      height="500"
    >
      <FSVirtualGrid
        :items="items"
        :columns="columns"
        :rowHeight="40"
        :gap="10"
      />
    </FSFadeOut>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridWideColumnsInFadeOut",
  setup() {
    const columns = [
      { text: "Label", value: "label", index: 0, hidden: false, width: 250 },
      { text: "Code", value: "code", index: 1, hidden: false, width: 250 },
      { text: "Type", value: "type", index: 2, hidden: false, width: 250 },
      { text: "Model", value: "model", index: 3, hidden: false, width: 250 },
      { text: "Manufacturer", value: "manufacturer", index: 4, hidden: false, width: 250 },
      { text: "Group", value: "group", index: 5, hidden: false, width: 250 },
      { text: "Location", value: "location", index: 6, hidden: false, width: 250 },
      { text: "Connectivity", value: "connectivity", index: 7, hidden: false, width: 250 },
      { text: "Status", value: "status", index: 8, hidden: false, width: 250 },
      { text: "Alerts", value: "alerts", index: 9, hidden: false, width: 250 }
    ];
    const items = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index + 1}`,
      code: `item-${index + 1}`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      model: `Model ${index % 4 + 1}`,
      manufacturer: index % 2 === 0 ? "Manufacturer A" : "Manufacturer B",
      group: `Group ${index % 5 + 1}`,
      location: `Location ${index % 7 + 1}`,
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns
    };
  }
});
</script>
