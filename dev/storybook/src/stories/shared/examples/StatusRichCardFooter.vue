<template>
  <FSStatusRichCard
    :modelStatus="modelStatus"
    :statusGroup="statusGroup"
    :title="undefined"
    :titleClamp="1"
    color="#50CC50"
    :fillBackground="true"
  >
    <template
      #footer="{ color }"
    >
      <FSChip
        :color="color"
        :label="$tr('ui.examples.target-69-c', 'Target: 69°C')"
      />
    </template>
  </FSStatusRichCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "StatusRichCardFooter",
  setup() {
    const modelStatus = {
          id: '1',
          label: 'Status label',
          index: 1,
          showDefault: false
        };
    const statusGroup = {
          label: '',
          value: '70',
          unit: '°C',
          icon: 'mdi-thermometer',
          color: '#E01515',
          sourceTimestamp: 1726547886000,
          enqueuedTimestamp: 1726547952000,
          processedTimestamp: 1726547958156,
        };

    return {
      modelStatus,
      statusGroup
    };
  }
});
</script>
