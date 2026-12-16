<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="devices"
    :height="400"
  >
    <template
      #item.status="{ item }"
    >
      <FSChip
        :label="item.status"
        :color="item.statusColor"
      />
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum, type FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualTableCellSlot",
  setup() {
    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Status", value: "status", index: 1, hidden: false, width: 160 }
    ];
    const devices = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: `Device ${index + 1}`,
      status: index % 3 === 0 ? "Offline" : "Online",
      statusColor: index % 3 === 0 ? ColorEnum.Error : ColorEnum.Success
    }));

    return {
      headers,
      devices
    };
  }
});
</script>
