<template>
  <FSRow
    gap="16px"
    :wrap="false"
  >
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="background"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-background", "Variant : background") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-standard", "Variant : standard") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="full"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-full", "Variant : full") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="[ColorEnum.Primary, ColorEnum.Error]"
      variant="gradient"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-gradient", "Variant : gradient") }}
      </FSSpan>
    </FSCard>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "CardVariants",
  setup() {
    return {
      ColorEnum
    };
  }
});
</script>
