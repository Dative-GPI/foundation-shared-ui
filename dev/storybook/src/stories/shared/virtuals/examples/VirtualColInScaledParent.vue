<template>
  <!-- Un parent réduit par un zoom, comme un menu pendant son animation d'ouverture. -->
  <FSCol
    style="transform: scale(0.25); transform-origin: top left"
  >
    <FSVirtualCol
      :items="items"
      :itemHeight="36"
      :gap="8"
      :height="320"
    >
      <template
        #item="{ item, height }"
      >
        <FSCard
          :height="height"
          width="100%"
          padding="0 12px"
          variant="standard"
        >
          <FSText>
            {{ item.label }}
          </FSText>
        </FSCard>
      </template>
    </FSVirtualCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "VirtualColInScaledParent",
  setup() {
    const items = Array.from({ length: 200 }, (_, index) => ({ id: index.toString(), label: `Item ${index + 1}` }));

    return {
      items
    };
  }
});
</script>
