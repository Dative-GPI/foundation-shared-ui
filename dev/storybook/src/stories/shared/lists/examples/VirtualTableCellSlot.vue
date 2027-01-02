<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="devices"
    :height="400"
    v-model:columnWidths="columnWidths"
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
import { defineComponent, ref } from "vue";

import { ColorEnum, type FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { ColumnWidths } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "VirtualTableCellSlot",
  setup() {
    // Les largeurs que l'utilisateur a choisies.
    const columnWidths = ref<ColumnWidths>({});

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
      columnWidths,
      headers,
      devices
    };
  }
});
</script>
