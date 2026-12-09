<template>
  <FSFadeOut
    height="500"
  >
    <FSVirtualWrap
      :items="items"
      :itemWidth="150"
      :itemHeight="90"
      :gap="10"
    >
      <template
        #item="{ item, width, height }"
      >
        <FSCard
          :width="width"
          :height="height"
          padding="0 12px"
          variant="standard"
        >
          <FSRow
            align="center-left"
            height="fill"
          >
            <FSIcon>
              mdi-home
            </FSIcon>
            <FSText>
              {{ item.label }}
            </FSText>
          </FSRow>
        </FSCard>
      </template>
    </FSVirtualWrap>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualWrapInFadeOut",
  setup() {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`
    }));

    return {
      ColorEnum,
      items
    };
  }
});
</script>
