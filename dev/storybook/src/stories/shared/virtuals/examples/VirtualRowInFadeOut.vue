<template>
  <FSFadeOut
    height="300"
    :hideHorizontalOverflow="false"
    :hideVerticalOverflow="true"
    :scrollOutside="false"
  >
    <!-- La liste prend la largeur de son contenu : c'est ce FSFadeOut qui défile, pas celui de FSVirtualRow. -->
    <FSVirtualRow
      :items="items"
      :itemWidth="itemWidth"
      :gap="10"
      height="100%"
      style="min-width: fit-content"
    >
      <template
        #item="{ item, width }"
      >
        <FSCard
          :width="width"
          height="100%"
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
    </FSVirtualRow>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualRowInFadeOut",
  setup() {
    const items = Array.from({ length: 25 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`,
      large: index % 3 === 0
    }));
    const itemWidth = (item: { large: boolean }) => item.large ? 200 : 150;

    return {
      ColorEnum,
      items,
      itemWidth
    };
  }
});
</script>
