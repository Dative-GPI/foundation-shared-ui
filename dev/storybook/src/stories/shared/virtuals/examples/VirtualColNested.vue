<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
  >
    <FSCol
      gap="32px"
    >
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.above-the-scroll", "Above the scrolling area") }}
        </FSText>
      </FSCard>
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
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-scroll", "Below the scrolling area") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColNested",
  setup() {
    const items = Array.from({ length: 2500 }, (_, index) => ({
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
