<template>
  <FSCard
    padding="20px"
    :color="ColorEnum.Background"
  >
    <FSCol
      gap="20px"
    >
      <FSText
        font="text-h3"
      >
        {{ $tr("ui.examples.widget-configuration-options", "Widget configuration options") }}
      </FSText>
      <FSWidgetStandardOptions
        v-model:widgetWidth="widgetWidth"
        v-model:widgetHeight="widgetHeight"
        v-model:hideBorders="hideBorders"
      />
      <FSCard
        padding="10px"
      >
        <FSCol>
          <FSText
            font="text-button"
          >
            {{ $tr("ui.examples.current-values", "Current values") }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.width-px", "Width: {0}px", widgetWidth) }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.height-px", "Height: {0}px", widgetHeight) }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.hide-borders", "Hide borders: {0}", hideBorders.toString()) }}
          </FSText>
        </FSCol>
      </FSCard>
    </FSCol>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "WidgetStandardOptionsDefault",
  setup() {
    const widgetWidth = ref(300);
    const widgetHeight = ref(200);
    const hideBorders = ref(false);

    return {
      ColorEnum,
      hideBorders,
      widgetHeight,
      widgetWidth
    };
  }
});
</script>
