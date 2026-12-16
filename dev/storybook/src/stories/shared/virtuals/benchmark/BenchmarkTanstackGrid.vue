<template>
  <!-- Exemple « Table » de la documentation de TanStack Virtual : lignes virtualisées, toutes les colonnes rendues,
       en-tête collé. Comme FSVirtualGrid. -->
  <div
    ref="parent"
    :style="containerStyle"
  >
    <div
      :style="headerStyle"
    >
      <div
        v-for="column in benchmarkColumns"
        :key="column.value"
        :style="cellStyle"
      >
        {{ column.text }}
      </div>
    </div>
    <div
      :style="contentStyle"
    >
      <div
        v-for="row in rows"
        :key="row.key.toString()"
        :style="row.style"
      >
        <div
          v-for="column in benchmarkColumns"
          :key="column.value"
          data-benchmark-cell
          :style="cellStyle"
        >
          {{ row.item[column.value] }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";
import { useVirtualizer } from "@tanstack/vue-virtual";

import { COLUMN_WIDTH, CONTAINER_HEIGHT, ROW_HEIGHT, benchmarkColumns, type BenchmarkItem } from "./benchmarkData";

export default defineComponent({
  name: "BenchmarkTanstackGrid",
  props: {
    items: {
      type: Array as PropType<BenchmarkItem[]>,
      required: true
    }
  },
  setup(props) {
    const parent = ref<HTMLElement | null>(null);

    const virtualizer = useVirtualizer(computed(() => ({
      count: props.items.length,
      getScrollElement: () => parent.value,
      estimateSize: () => ROW_HEIGHT,
      getItemKey: (index: number) => props.items[index].id,
      overscan: 5
    })));

    const width = `${benchmarkColumns.length * COLUMN_WIDTH}px`;
    const gridRow = { display: "grid", gridTemplateColumns: `repeat(${benchmarkColumns.length}, ${COLUMN_WIDTH}px)`, width };

    const containerStyle = { height: `${CONTAINER_HEIGHT}px`, overflow: "auto" as const };
    const headerStyle = { ...gridRow, position: "sticky" as const, top: "0", zIndex: 1, height: `${ROW_HEIGHT}px`, fontWeight: "bold" };
    const cellStyle = { height: `${ROW_HEIGHT}px`, display: "flex", alignItems: "center", padding: "0 8px", background: "white", whiteSpace: "nowrap" as const, overflow: "hidden" };

    const contentStyle = computed(() => ({ height: `${virtualizer.value.getTotalSize()}px`, width, position: "relative" as const }));

    const rows = computed(() => virtualizer.value.getVirtualItems().map(row => ({
      key: row.key,
      item: props.items[row.index],
      style: { ...gridRow, position: "absolute" as const, top: "0", left: "0", transform: `translateY(${row.start}px)` }
    })));

    return {
      benchmarkColumns,
      parent,
      containerStyle,
      headerStyle,
      cellStyle,
      contentStyle,
      rows
    };
  }
});
</script>
