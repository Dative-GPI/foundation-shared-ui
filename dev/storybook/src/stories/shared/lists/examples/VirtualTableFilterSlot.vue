<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="devices"
    :height="400"
    v-model:filters="filters"
    v-model:columnWidths="columnWidths"
  >
    <template
      #filter.model="{ filter }"
    >
      <FSText>
        {{ labels[filter.value] }}
      </FSText>
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { TableFilters } from "@dative-gpi/foundation-shared-components/composables";
import type { ColumnWidths } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "VirtualTableFilterSlot",
  setup() {
    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Model", value: "model", index: 1, hidden: false, filterable: true }
    ];
    const devices = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: `Device ${index + 1}`,
      model: index % 2 === 0 ? "Pump" : "Valve"
    }));

    // Les valeurs du filtre, que la liste fournit, et ce que le slot affiche pour chacune.
    const filters = ref<TableFilters>({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: false }]
    });
    // Les largeurs que l'utilisateur a choisies.
    const columnWidths = ref<ColumnWidths>({});
    const labels: Record<string, string> = {
      Pump: "Pump, 100 devices",
      Valve: "Valve, 100 devices"
    };

    return {
      headers,
      devices,
      filters,
      columnWidths,
      labels
    };
  }
});
</script>
