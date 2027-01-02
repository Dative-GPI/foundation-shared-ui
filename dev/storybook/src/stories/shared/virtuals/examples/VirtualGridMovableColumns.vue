<template>
  <FSVirtualGrid
    :items="items"
    :columns="columns"
    :rowHeight="40"
    :height="400"
    @move:column="onMoveColumn"
  />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { ColumnMove, VirtualGridColumn } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "VirtualGridMovableColumns",
  setup() {
    // « Label » reste la première : elle n'est pas `movable`, et aucune autre ne passe devant.
    const columns = ref<VirtualGridColumn[]>([
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true, movable: true },
      { text: "Type", value: "type", width: 120, movable: true },
      { text: "Status", value: "status", width: 200, movable: true }
    ]);
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index + 1}`,
      code: `item-${index + 1}`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      status: index % 2 === 0 ? "Active" : "Inactive"
    }));

    // La grille dit quelle colonne a bougé, et devant laquelle elle se place : le parent change l'ordre de ses colonnes.
    const onMoveColumn = ({ column, before }: ColumnMove): void => {
      const moved = columns.value.filter(({ value }) => value === column);
      const others = columns.value.filter(({ value }) => value !== column);
      const position = before == null ? others.length : others.findIndex(({ value }) => value === before);
      columns.value = [...others.slice(0, position), ...moved, ...others.slice(position)];
    };

    return {
      items,
      columns,
      onMoveColumn
    };
  }
});
</script>
