<template>
  <FSFadeOut
    height="500"
  >
    <FSVirtualCol
      :items="items"
      :itemHeight="itemHeight"
      :gap="10"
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
    </FSVirtualCol>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColInFadeOut",
  setup() {
    const items = Array.from({ length: 25 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      ColorEnum,
      items,
      itemHeight
    };
  }
});
</script>
