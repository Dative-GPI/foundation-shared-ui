<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-images', 'Show images')"
      @click="shown = true"
    />
    <FSVirtualCol
      v-if="shown"
      :items="images"
      :itemHeight="80"
      :gap="8"
      :height="400"
    >
      <template
        #item="{ item }"
      >
        <FSImageUI
          :source="item.source"
          :width="120"
          :height="80"
        />
      </template>
    </FSVirtualCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ImageUIInVirtualList",
  setup() {
    const shown = ref(false);
    const images = ref(Array.from({ length: 50 }, (_, index) => ({
      id: `${index + 1}`,
      source: `/api/foundation/shared/v1/images/${index + 1}/thumbnail`
    })));

    return {
      shown,
      images
    };
  }
});
</script>
