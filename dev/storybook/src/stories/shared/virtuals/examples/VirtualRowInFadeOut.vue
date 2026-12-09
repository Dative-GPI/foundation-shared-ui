<template>
  <FSFadeOut
    height="300"
    :hideHorizontalOverflow="false"
    :hideVerticalOverflow="true"
  >
    <FSRow
      :wrap="false"
      gap="32px"
      width="hug"
      height="100%"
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
        :gap="10"
        height="100%"
      >
        <template
          #item="{ item }"
        >
          <FSCard
            :width="item.width"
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
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualRowInFadeOut",
  setup() {
    const items = Array.from({ length: 2500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`,
      width: index % 3 === 0 ? 200 : 150
    }));

    return {
      ColorEnum,
      items
    };
  }
});
</script>
