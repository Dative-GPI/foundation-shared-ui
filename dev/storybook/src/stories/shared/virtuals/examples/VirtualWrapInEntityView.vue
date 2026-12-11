<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
  >
    <template
      #toolbar
    >
      <FSButtonEdit
        @click="showFirstBlock = !showFirstBlock"
      />
      <FSButtonRemove
        @click="showSecondBlock = !showSecondBlock"
      />
    </template>
    <FSCol
      gap="32px"
    >
      <FSCard
        v-if="showFirstBlock"
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.first-block", "First block (Edit hides it)") }}
        </FSText>
      </FSCard>
      <FSCard
        v-if="showSecondBlock"
        height="200"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.second-block", "Second block (Remove hides it)") }}
        </FSText>
      </FSCard>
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
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-list", "Below the list") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualWrapInEntityView",
  setup() {
    const showFirstBlock = ref(true);
    const showSecondBlock = ref(true);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`
    }));

    return {
      ColorEnum,
      items,
      showFirstBlock,
      showSecondBlock
    };
  }
});
</script>
