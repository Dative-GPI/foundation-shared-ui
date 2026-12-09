<template>
  <FSCol>
    <FSRow>
      <FSButton
        :label="$tr('ui.examples.africa-abidjan', 'Africa/Abidjan')"
        @click="setTimeZone('Africa/Abidjan')"
      />
      <FSButton
        :label="$tr('ui.examples.europe-paris', 'Europe/Paris')"
        @click="setTimeZone('Europe/Paris')"
      />
      <FSButton
        :label="$tr('ui.examples.america-guatemala', 'America/Guatemala')"
        @click="setTimeZone('America/Guatemala')"
      />
      <FSButton
        :label="$tr('ui.examples.asia-kamchatka', 'Asia/Kamchatka')"
        @click="setTimeZone('Asia/Kamchatka')"
      />
    </FSRow>
    <FSDateField
      :label="$tr('ui.examples.date-primary-color', 'Date, primary color')"
      v-model="value1"
    />
    <FSDivider />
    <FSDateField
      :label="$tr('ui.examples.required-date-warning-color-with-description', 'Required date, warning color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :color="ColorEnum.Warning"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSDateField
      :label="$tr('ui.examples.disabled-date-error-color-with-description', 'Disabled date, error color, with description')"
      :color="ColorEnum.Error"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

export default defineComponent({
  name: "DateFieldVariations",
  setup() {
    const setTimeZone = useAppTimeZone().setAppTimeZone;
    const value1 = ref<number | null>(null);
    const value2 = ref(1701208800000);
    const value3 = ref(1701208800000);

    return {
      ColorEnum,
      setTimeZone,
      value1,
      value2,
      value3
    };
  }
});
</script>
