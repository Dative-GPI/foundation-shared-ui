<template>
  <FSVirtualTableUI
    v-if="props.implementation === 'fs-virtual'"
    :headers="benchmarkColumns"
    :items="items"
    :loading="loading"
    :search="search"
    :filters="filters"
    :sortBy="sortBy"
    :rowHeight="ROW_HEIGHT"
    :height="CONTAINER_HEIGHT"
    @update:search="onUpdateSearch"
    @update:filters="onUpdateFilters"
    @update:sortBy="onUpdateSortBy"
  />
  <FSDataTableUI
    v-else-if="props.implementation === 'fs-data-table'"
    :headers="benchmarkColumns"
    :items="props.items"
    :disableIterator="true"
  />
  <div
    v-else
    data-benchmark-unsupported
  >
    Not supported
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, toRef, type PropType } from "vue";

import { useClientTable } from "@dative-gpi/foundation-shared-components/composables";

import FSVirtualTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSVirtualTableUI.vue";
import FSDataTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSDataTableUI.vue";

import { CONTAINER_HEIGHT, ROW_HEIGHT, benchmarkColumns, type BenchmarkImplementation, type BenchmarkItem } from "./benchmarkData";

// Une table et la liste qui la remplit en mode front : toutes les entités sont là, la liste les cherche à chaque frappe.
// FSDataTableUI, qui cherche elle-même, sert de comparaison.
export default defineComponent({
  name: "BenchmarkTable",
  components: {
    FSVirtualTableUI,
    FSDataTableUI
  },
  props: {
    implementation: {
      type: String as PropType<BenchmarkImplementation>,
      required: true
    },
    items: {
      type: Array as PropType<BenchmarkItem[]>,
      required: true
    }
  },
  setup(props) {
    // Les entités sont déjà là, comme après la réponse d'un `getMany`.
    const fetching = ref(true);
    const { items, loading, search, filters, sortBy, onUpdateSearch, onUpdateFilters, onUpdateSortBy } = useClientTable(toRef(props, "items"), fetching, () => benchmarkColumns);
    fetching.value = false;

    return {
      props,
      benchmarkColumns,
      CONTAINER_HEIGHT,
      ROW_HEIGHT,
      items,
      loading,
      search,
      filters,
      sortBy,
      onUpdateSearch,
      onUpdateFilters,
      onUpdateSortBy
    };
  }
});
</script>
