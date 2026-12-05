<template>
  <FSDataTableUI
    :selectable="true"
    :items="items2"
    v-model:headers="headers"
    v-model="modelValue"
    :includeDraggable="true"
    :sortDraggable="true"
  >
    <template
      #toolbar
    >
      <FSButton
        :label="$tr('ui.examples.toolbar-1', 'Toolbar 1')"
      />
      <FSButton
        :label="$tr('ui.examples.toolbar-button-2', 'Toolbar button 2')"
      />
      <FSButton
        :label="$tr('ui.examples.toolbar-button-3', 'Toolbar button 3')"
      />
    </template>
  </FSDataTableUI>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const items2 = Array.from(Array(25).keys()).map(i => ({
  id: i.toString(),
  column1: `${i}`,
  column2: `${i}${String.fromCharCode(65 + i)}`,
  column3: `${String.fromCharCode(65 + i)}`,
  column4: (i % 5 !== 0) ? `${i}${String.fromCharCode(65 + i)}` : null
}));
const headers2 = [{
  text: "Column 1 - sortable",
  value: "column1",
  index: 0,
  hidden: false,
  width: "100px",
  sortable: true,
  filterable: false
}, {
  text: "Column 2",
  value: "column2",
  index: 1,
  hidden: false,
  width: "80px",
  sortable: true,
  filterable: false
}, {
  text: "Column 3",
  value: "column3",
  index: 2,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}, {
  text: "Column 4",
  value: "column4",
  index: 3,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}];

export default defineComponent({
  name: "DataTableWithToolbarSlot",
  setup() {
    const headers = ref(headers2);
    const modelValue = ref<string[]>([]);

    return {
      headers,
      items2,
      modelValue
    };
  }
});
</script>
