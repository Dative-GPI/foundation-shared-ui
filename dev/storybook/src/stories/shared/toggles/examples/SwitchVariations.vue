<template>
  <FSCol
    gap="30px"
  >
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.primary-color", "Primary color") }}
    </FSText>
    <FSCol>
      <FSSwitch
        v-model="value1"
      />
      <FSSwitch
        v-model="value2"
        :label="$tr('ui.examples.second-switch', 'Second switch')"
      />
      <FSSwitch
        v-model="value3"
        :label="$tr('ui.examples.third-switch', 'Third switch')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.variant-right", "Variant right") }}
    </FSText>
    <FSCol>
      <FSSwitch
        variant="right"
        v-model="value1"
      />
      <FSSwitch
        variant="right"
        v-model="value2"
        :label="$tr('ui.examples.second-switch', 'Second switch')"
      />
      <FSSwitch
        variant="right"
        v-model="value3"
        :label="$tr('ui.examples.third-switch', 'Third switch')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.success-color", "Success color") }}
    </FSText>
    <FSCol>
      <FSSwitch
        v-model="value4"
        :color="ColorEnum.Success"
      />
      <FSSwitch
        v-model="value5"
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.second-switch', 'Second switch')"
      />
      <FSSwitch
        v-model="value6"
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.third-switch', 'Third switch')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.primary-color-disabled", "Primary color, disabled") }}
    </FSText>
    <FSCol>
      <FSSwitch
        :modelValue="false"
        :disabled="true"
      />
      <FSSwitch
        :modelValue="true"
        :disabled="true"
        :label="$tr('ui.examples.second-switch-disabled', 'Second switch (disabled)')"
      />
      <FSSwitch
        :modelValue="false"
        :disabled="true"
        :label="$tr('ui.examples.third-switch-disabled', 'Third switch (disabled)')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SwitchVariations",
  setup() {
    const value1 = ref(false);
    const value2 = ref(false);
    const value3 = ref(false);
    const value4 = ref(true);
    const value5 = ref(false);
    const value6 = ref(false);

    return {
      ColorEnum,
      value1,
      value2,
      value3,
      value4,
      value5,
      value6
    };
  }
});
</script>
