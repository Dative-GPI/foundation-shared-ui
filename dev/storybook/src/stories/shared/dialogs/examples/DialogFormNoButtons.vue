<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.disabled-buttons-dialog', 'Disabled buttons dialog')"
      @click="dialogOpen = true"
    />
    <FSDialogForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.no-buttons-dialog', 'No buttons dialog')"
      :showCancelButton="false"
      :showSubmitButton="false"
    >
      <template
        #body
      >
        <FSTranslateField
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
  name: "DialogFormNoButtons",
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
