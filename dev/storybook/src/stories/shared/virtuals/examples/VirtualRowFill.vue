<template>
  <FSRow
    :wrap="false"
    gap="16px"
  >
    <FSCard
      height="300"
      width="100"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.before-the-list", "Before the list") }}
      </FSText>
    </FSCard>
    <!-- Dans un parent en flex, la liste ne rétrécit sous la largeur de son contenu qu'avec min-width: 0. -->
    <FSVirtualRow
      :items="items"
      :itemWidth="itemWidth"
      :gap="10"
      width="fill"
      height="300"
      style="min-width: 0"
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
      height="300"
      width="100"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.after-the-list", "After the list") }}
      </FSText>
    </FSCard>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualRowFill",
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
