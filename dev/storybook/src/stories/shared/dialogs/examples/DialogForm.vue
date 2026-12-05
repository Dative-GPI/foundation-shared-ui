<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-form', 'Dialog form')"
      @click="dialogOpen = true"
    />
    <FSDialogForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :subtitle="$tr('ui.examples.fill-the-form', 'Fill the form')"
      @click:submitButton="dialogOpen = false"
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
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogForm",
  setup() {
    const dialogOpen = ref(false);
    const label = ref("");

    return {
      ColorEnum,
      TextRules,
      dialogOpen,
      label
    };
  }
});
</script>
