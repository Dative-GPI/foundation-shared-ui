<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '400')"
      @click="showItem"
    />
    <FSVirtualWrap
      ref="list"
      :items="items"
      :itemWidth="150"
      :itemHeight="90"
      :gap="10"
      height="400"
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
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualWrapScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`
    }));

    const showItem = () => list.value?.scrollToIndex(400);

    return {
      list,
      items,
      showItem
    };
  }
});
</script>
