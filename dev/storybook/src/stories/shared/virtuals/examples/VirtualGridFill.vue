<template>
  <FSCol
    height="600"
    gap="16px"
  >
    <FSCard
      height="100"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-list", "Above the list") }}
      </FSText>
    </FSCard>
    <!-- Dans un parent en flex, la liste ne rétrécit sous la hauteur de son contenu qu'avec min-height: 0. -->
    <FSVirtualGrid
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
      height="fill"
      style="min-height: 0px"
    >
      <template
        #cell.label="{ item }"
      >
        <FSText>
          {{ item.label }}
        </FSText>
      </template>
    </FSVirtualGrid>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridFill",
  setup() {
    const columns = [
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
      { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
      { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
      { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
    ];
    const items = Array.from({ length: 500 }, (_, index) => ({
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
