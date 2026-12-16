<template>
  <FSFadeOut
    height="500"
  >
    <FSVirtualGrid
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
    >
      <template
        #cell.label="{ item }"
      >
        <FSText
          font="text-button"
        >
          {{ item.label }}
        </FSText>
      </template>
    </FSVirtualGrid>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridInFadeOut",
  setup() {
    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Type", value: "type", width: 150 },
      { text: "Connectivity", value: "connectivity", width: 150 },
      { text: "Status", value: "status", width: 150 },
      { text: "Alerts", value: "alerts", width: 150 }
    ];
    const items = Array.from({ length: 1000 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index + 1}`,
      code: `item-${index + 1}`,
      type: index % 2 === 0 ? "Type A" : "Type B",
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
