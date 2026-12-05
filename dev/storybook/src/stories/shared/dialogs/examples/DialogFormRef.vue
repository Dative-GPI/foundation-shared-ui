<template>
  <FSCol>
    <FSButton
      :label="$tr('ui.examples.open-manual-validation-dialog', 'Open manual validation dialog')"
      :color="ColorEnum.Primary"
      @click="dialog = true"
    />
    <FSDialogForm
      ref="dialogRef"
      width="500px"
      :title="$tr('ui.examples.manual-validation-dialog', 'Manual validation dialog')"
      v-model="dialog"
      @update:isValidForm="isValidForm = $event"
    >
      <template
        #body
      >
        <FSCol>
          <FSTranslateField
            :label="$tr('ui.examples.label', 'Label')"
            :required="true"
            :rules="[TextRules.required()]"
            v-model="label"
          />
          <FSRow>
            <FSButton
              :label="$tr('ui.examples.validate-form', 'Validate form')"
              @click="validate"
            />
            <FSButton
              :label="$tr('ui.examples.reset-validation', 'Reset validation')"
              @click="resetValidation"
            />
          </FSRow>
          <FSText>
            {{ $tr("ui.examples.form-is-valid", "Form is valid: {0}", String(isValidForm === true)) }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.validated-times", "Validated {0} times", validations) }}
          </FSText>
        </FSCol>
      </template>
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

import type FSDialogForm from "@dative-gpi/foundation-shared-components/components/FSDialogForm.vue";

export default defineComponent({
  name: "DialogFormRef",
  setup() {
    const dialogRef = ref<InstanceType<typeof FSDialogForm> | null>(null);
    const dialog = ref(false);
    const label = ref("");
    const isValidForm = ref<boolean | null>(null);
    const validations = ref(0);

    const validate = async (): Promise<void> => {
      if (!dialogRef.value) {
        return;
      }
      const form = await dialogRef.value.validateForm();
      if (form.valid) {
        validations.value++;
      }
    };

    const resetValidation = (): void => {
      dialogRef.value?.resetFormValidation();
    };

    return {
      ColorEnum,
      dialog,
      dialogRef,
      isValidForm,
      label,
      TextRules,
      validations,
      resetValidation,
      validate
    };
  }
});
</script>
