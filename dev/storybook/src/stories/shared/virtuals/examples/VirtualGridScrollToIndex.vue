<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '500')"
      @click="showItem"
    />
    <FSVirtualGrid
      ref="list"
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
      height="400"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualGridScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const columns = [
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Status", value: "status", index: 2, hidden: false, width: 150 }
    ];
    const items = Array.from({ length: 1000 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index + 1}`,
      code: `item-${index + 1}`,
      status: index % 2 === 0 ? "Active" : "Inactive"
    }));

    const showItem = () => list.value?.scrollToIndex(499);

    return {
      list,
      items,
      columns,
      showItem
    };
  }
});
</script>
