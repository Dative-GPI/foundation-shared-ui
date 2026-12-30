<template>
  <FSVirtualGrid
    :items="items"
    :columns="columns"
    :rowHeight="40"
    :gap="10"
    :height="400"
    @resize:columns="onResizeColumns"
  />
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import type { ColumnWidths, VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "VirtualGridResizableColumns",
  setup() {
    // Au départ, « Label » et « Code » se partagent la place restante.
    const initialColumns: VirtualGridColumn[] = [
      { text: "Label", value: "label", width: 200, grow: true, resizable: true },
      { text: "Code", value: "code", width: 150, grow: true, resizable: true },
      { text: "Type", value: "type", width: 150, resizable: true },
      { text: "Status", value: "status", width: 150, resizable: true }
    ];
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index + 1}`,
      code: `item-${index + 1}`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      status: index % 2 === 0 ? "Active" : "Inactive"
    }));

    // Les largeurs après un redimensionnement : la grille les donne toutes, et plus aucune colonne ne s'étire.
    const widths = ref<ColumnWidths | null>(null);

    const columns = computed((): VirtualGridColumn[] => initialColumns.map(column => widths.value == null
      ? column
      : { ...column, width: widths.value[column.value], grow: false }));

    const onResizeColumns = (value: ColumnWidths): void => {
      widths.value = value;
    };

    return {
      items,
      columns,
      onResizeColumns
    };
  }
});
</script>
