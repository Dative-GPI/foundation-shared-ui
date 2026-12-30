<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="items"
    :height="400"
    v-model:columnWidths="columnWidths"
  >
    <template
      #toolbar
    >
      <FSButtonCheckbox
        :label="$tr('ui.examples.offline-only', 'Offline only')"
        v-model="offlineOnly"
      />
    </template>
    <template
      #append-toolbar
    >
      <FSButton
        prependIcon="mdi-download-outline"
        :label="$tr('ui.examples.export', 'Export')"
      />
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { ColumnWidths } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "VirtualTableToolbarSlots",
  setup() {
    const offlineOnly = ref(false);
    // Les largeurs que l'utilisateur a choisies.
    const columnWidths = ref<ColumnWidths>({});

    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Status", value: "status", index: 1, hidden: false, width: 160 }
    ];
    const devices = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: `Device ${index + 1}`,
      status: index % 3 === 0 ? "Offline" : "Online"
    }));

    const items = computed(() => offlineOnly.value ? devices.filter(({ status }) => status === "Offline") : devices);

    return {
      offlineOnly,
      columnWidths,
      headers,
      items
    };
  }
});
</script>
