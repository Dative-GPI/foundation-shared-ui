<template>
  <FSCol>
    <FSSlider
      :label="$tr('ui.examples.slider-dark-color', 'Slider - dark color')"
      v-model="value1"
    />
    <FSDivider />
    <FSSlider
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.slider-min-0-max-10-step', 'Slider - min: 0 - max: 10 - step: 1 - primary color')"
      :min="0"
      :max="10"
      :step="1"
      v-model="value2"
    />
    <FSDivider />
    <FSSlider
      :color="ColorEnum.Warning"
      :label="$tr('ui.examples.required-slider-min-0-max-10', 'Required slider - min: 0 - max: 10 - step: 1 - ticks - warning color')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      showTicks="always"
      :min="0"
      :max="25"
      :step="1"
      v-model="value3"
    />
    <FSDivider />
    <FSSlider
      :label="$tr('ui.examples.disabled', 'Disabled')"
      :disabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SliderVariations",
  setup() {
    const value1 = ref(0);
    const value2 = ref(5);
    const value3 = ref(15);
    const value4 = ref(50);

    return {
      ColorEnum,
      value1,
      value2,
      value3,
      value4
    };
  }
});
</script>
