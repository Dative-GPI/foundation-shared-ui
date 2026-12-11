<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '1500')"
      @click="showItem"
    />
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
      height="400"
    >
      <FSVirtualCol
        ref="list"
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
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const items = Array.from({ length: 2500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    const showItem = () => list.value?.scrollToIndex(1500);

    return {
      ColorEnum,
      list,
      items,
      itemHeight,
      showItem
    };
  }
});
</script>
