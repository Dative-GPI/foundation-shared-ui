<template>
  <FSStatusRichCard
    :modelStatus="modelStatus"
    :statusGroup="statusGroup"
    :title="undefined"
    :titleClamp="2"
    :color="undefined"
    :fillBackground="true"
  >
    <template
      #corner="{ color }"
    >
      <FSIcon
        :color="color"
      >
        mdi-information-outline
      </FSIcon>
    </template>
  </FSStatusRichCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "StatusRichCardCorner",
  setup() {
    const modelStatus = {
          id: '1',
          label: 'Status label',
          index: 1,
          showDefault: false
        };
    const statusGroup = {
          label: 'Too hot',
          value: '',
          unit: '',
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
