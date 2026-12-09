<template>
  <FSCol>
    <FSTreeViewGroup
      :label="$tr('ui.examples.group', 'Group')"
      v-model="value1"
    />
    <FSDivider />
    <FSTreeViewGroup
      :label="$tr('ui.examples.group-with-multiple-selection', 'Group with multiple selection')"
      :multiple="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTreeViewGroup
      :label="$tr('ui.examples.group-with-sawn-branch', 'Group with sawn branch')"
      exclude="12"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TreeViewGroupVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string | null>(null);

    return {
      value1,
      value2,
      value3
    };
  }
});
</script>
