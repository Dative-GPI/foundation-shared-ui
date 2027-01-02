<template>
  <!-- La même chip, dans une place de plus en plus étroite. -->
  <FSCol
    gap="12px"
  >
    <FSRow
      v-for="width in widths"
      :width="width"
      :wrap="false"
      :key="width"
    >
      <FSSubgroupingChip
        groupingLabel="Usage énergétique"
        groupingIcon="mdi-flash"
        groupingColor="#FF9800"
        label="Neige"
        icon="mdi-snowflake"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SubgroupingChipNarrow",
  setup() {
    const widths = [320, 200, 150, 130];

    return {
      widths
    };
  }
});
</script>
