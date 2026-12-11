<template>
  <FSVirtualGrid
    v-if="props.implementation === 'fs-virtual'"
    :items="props.items"
    :columns="benchmarkColumns"
    :rowHeight="ROW_HEIGHT"
    :gap="0"
    :height="props.pageMode ? null : CONTAINER_HEIGHT"
  />
  <VirtuaGrid
    v-else-if="props.implementation === 'virtua' && !props.pageMode"
    :rows="props.items.length + 1"
    :cols="benchmarkColumns.length"
    :rowHeight="ROW_HEIGHT"
    :colWidth="COLUMN_WIDTH"
    :headerRows="1"
    :style="containerStyle"
  >
    <template
      #default="{ row, col }"
    >
      <div
        data-benchmark-cell
        :style="cellStyle"
      >
        {{ row === 0 ? benchmarkColumns[col].text : props.items[row - 1][benchmarkColumns[col].value] }}
      </div>
    </template>
  </VirtuaGrid>
  <BenchmarkTanstackGrid
    v-else-if="props.implementation === 'tanstack' && !props.pageMode"
    :items="props.items"
  />
  <v-data-table-virtual
    v-else-if="props.implementation === 'vuetify' && !props.pageMode"
    :headers="vuetifyHeaders"
    :items="props.items"
    itemValue="id"
    :height="CONTAINER_HEIGHT"
    fixedHeader
  />
  <FSDataTableUI
    v-else-if="props.implementation === 'fs-data-table'"
    :headers="benchmarkColumns"
    :items="props.items"
    :rowsPerPage="-1"
    :disableIterator="true"
  />
  <div
    v-else-if="props.implementation === 'v-for'"
    :style="containerStyle"
  >
    <div
      :style="tableStyle"
    >
      <div
        v-for="column in benchmarkColumns"
        :key="column.value"
        :style="headerCellStyle"
      >
        {{ column.text }}
      </div>
      <template
        v-for="item in props.items"
        :key="item.id"
      >
        <div
          v-for="column in benchmarkColumns"
          :key="column.value"
          data-benchmark-cell
          :style="cellStyle"
        >
          {{ item[column.value] }}
        </div>
      </template>
    </div>
  </div>
  <div
    v-else
    data-benchmark-unsupported
  >
    Not supported
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";
import { VGrid } from "virtua/vue";

import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSDataTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSDataTableUI.vue";

import { COLUMN_WIDTH, CONTAINER_HEIGHT, ROW_HEIGHT, benchmarkColumns, type BenchmarkImplementation, type BenchmarkItem } from "./benchmarkData";
import BenchmarkTanstackGrid from "./BenchmarkTanstackGrid.vue";

export default defineComponent({
  name: "BenchmarkGrid",
  components: {
    BenchmarkTanstackGrid,
    FSVirtualGrid,
    FSDataTableUI,
    VirtuaGrid: VGrid
  },
  props: {
    implementation: {
      type: String as PropType<BenchmarkImplementation>,
      required: true
    },
    items: {
      type: Array as PropType<BenchmarkItem[]>,
      required: true
    },
    pageMode: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  setup(props) {
    const vuetifyHeaders = benchmarkColumns.map(column => ({ title: column.text, key: column.value, width: COLUMN_WIDTH }));

    const containerStyle = computed(() => props.pageMode ? { overflowX: "auto" as const } : { height: `${CONTAINER_HEIGHT}px`, overflow: "auto" as const });

    const tableStyle = {
      display: "grid",
      gridTemplateColumns: `repeat(${benchmarkColumns.length}, ${COLUMN_WIDTH}px)`,
      gridAutoRows: `${ROW_HEIGHT}px`,
      width: "max-content"
    };

    const cellStyle = { height: "100%", display: "flex", alignItems: "center", padding: "0 8px", background: "white", whiteSpace: "nowrap" as const, overflow: "hidden" };

    const headerCellStyle = { ...cellStyle, position: "sticky" as const, top: "0", fontWeight: "bold" };

    return {
      COLUMN_WIDTH,
      CONTAINER_HEIGHT,
      ROW_HEIGHT,
      benchmarkColumns,
      props,
      vuetifyHeaders,
      containerStyle,
      tableStyle,
      cellStyle,
      headerCellStyle
    };
  }
});
</script>
