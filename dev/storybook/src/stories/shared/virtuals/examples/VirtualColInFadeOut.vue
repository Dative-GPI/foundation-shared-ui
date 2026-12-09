<template>
  <FSFadeOut
    height="800"
  >
    <FSCol
      gap="32px"
    >
      <FSCard
        height="300"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.above-the-list", "Above the list") }}
        </FSText>
      </FSCard>
      <FSVirtualCol
        :items="items"
        :gap="10"
      >
        <template
          #item="{ item }"
        >
          <FSCard
            :height="item.height"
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
      <FSCard
        height="300"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-list", "Below the list") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColInFadeOut",
  setup() {
    const items = Array.from({ length: 2500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`,
      height: index % 3 === 0 ? 100 : 50
    }));

    return {
      ColorEnum,
      items
    };
  }
});
</script>
