<template>
  <FSForm
    v-model="valid"
    variant="standard"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSTextField
        :label="$tr('ui.examples.rules-required-min-10-characters', 'Rules: required & min 10 characters')"
        :rules="[TextRules.required(), TextRules.min(10)]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTextField
        :label="$tr('ui.examples.rules-max-10-characters', 'Rules: max 10 characters')"
        :rules="[TextRules.max(10)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSTextField
        :label="$tr('ui.examples.rules-required-min-10-characters-at', 'Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit')"
        :rules="[TextRules.required(), TextRules.min(10), TextRules.special(), TextRules.uppercase(), TextRules.lowercase(), TextRules.digit()]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TextFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref("");
    const value2 = ref("");
    const value3 = ref("");

    return {
      TextRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
</script>
