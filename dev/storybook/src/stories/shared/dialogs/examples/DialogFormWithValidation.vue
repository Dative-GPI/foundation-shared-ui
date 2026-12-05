<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-form-with-validation', 'Dialog form with validation')"
      @click="dialogOpen = true"
    />
    <FSDialogForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-with-validation', 'Form with validation')"
      :subtitle="$tr('ui.examples.fill-the-form', 'Fill the form')"
      :validation="validation"
      @click:submitButton="validation = true"
      @click:validateButton="() => { validation = false; dialogOpen = false; }"
    >
      <template
        #body
      >
        <FSTextField
          :label="$tr('ui.examples.label', 'Label')"
          :required="true"
          :rules="[TextRules.required()]"
          v-model="label"
        />
      </template>
      <template
        #validation
      >
        <FSSpan
          :color="ColorEnum.Success"
        >
          {{ $tr("ui.examples.validation-done-you-may-close-this", "Validation done, you may close this dialog") }}
        </FSSpan>
      </template>
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogFormWithValidation",
  setup() {
    const dialogOpen = ref(false);
    const validation = ref(false);
    const label = ref("");

    return {
      ColorEnum,
      TextRules,
      dialogOpen,
      label,
      validation
    };
  }
});
</script>
