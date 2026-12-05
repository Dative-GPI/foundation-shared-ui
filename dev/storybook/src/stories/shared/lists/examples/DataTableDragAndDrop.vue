<template>
  <FSCol
    gap="10px"
  >
    <FSDataTableUI
      :selectable="true"
      :showSearch="false"
      :disableIterator="false"
      :disableTable="false"
      :includeDraggable="false"
      :sortDraggable="true"
      v-model:items="items"
      v-model:headers="headers"
      v-model="modelValue"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DataTableDragAndDrop",
  setup() {
    const headers = ref([{
      text: "Label",
      value: "column1",
      index: 0,
      hidden: false,
      sortable: true,
      filterable: true,
      loading: false
    }]);
    const items = ref(Array.from(Array(20).keys()).map((i) => ({
      id: i.toString(),
      column1: `Element ${i}`,
    })));
    const modelValue = ref<string[]>([]);

    return {
      headers,
      items,
      modelValue
    };
  }
});
</script>
