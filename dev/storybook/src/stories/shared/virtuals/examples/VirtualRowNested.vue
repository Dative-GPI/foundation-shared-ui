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
        height="300"
        :hideHorizontalOverflow="false"
        :hideVerticalOverflow="true"
        :scrollOutside="false"
      >
        <!-- FSRow plafonne à max-width: 100% : sans ce style, les blocs rétrécissent au lieu de défiler. -->
        <FSRow
          :wrap="false"
          gap="32px"
          width="hug"
          height="100%"
          style="max-width: none; min-width: fit-content"
        >
          <FSCard
            height="fill"
            width="800"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.before-the-list", "Before the list") }}
            </FSText>
          </FSCard>
          <FSVirtualRow
            :items="items"
            :itemWidth="itemWidth"
            :gap="10"
            height="100%"
            width="2600"
            :scrollOutside="false"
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
          <FSCard
            height="fill"
            width="800"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.after-the-list", "After the list") }}
            </FSText>
          </FSCard>
        </FSRow>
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
  name: "VirtualRowNested",
  setup() {
    const items = Array.from({ length: 2500 }, (_, index) => ({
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
