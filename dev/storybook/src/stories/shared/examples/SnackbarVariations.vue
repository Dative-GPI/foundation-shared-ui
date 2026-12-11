<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.success', 'Success')"
      :color="ColorEnum.Success"
      @click="snackbar1 = true"
    />
    <FSButton
      :label="$tr('ui.examples.error', 'Error')"
      :color="ColorEnum.Error"
      @click="snackbar2 = true"
    />
    <FSButton
      :label="$tr('ui.examples.warning', 'Warning')"
      :color="ColorEnum.Warning"
      @click="snackbar3 = true"
    />
    <FSButton
      :label="$tr('ui.examples.standard-variant', 'Standard variant')"
      :color="ColorEnum.Primary"
      @click="snackbar4 = true"
    />
    <FSSnackbar
      v-model="snackbar1"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.operation-completed-successfully', 'Operation completed successfully!')"
      icon="mdi-check-circle"
      :color="ColorEnum.Success"
    />
    <FSSnackbar
      v-model="snackbar2"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.an-error-occurred-please-try-again', 'An error occurred. Please try again.')"
      icon="mdi-alert-circle"
      :color="ColorEnum.Error"
    />
    <FSSnackbar
      v-model="snackbar3"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.warning-this-action-cannot-be-undone', 'Warning: This action cannot be undone.')"
      icon="mdi-alert"
      :color="ColorEnum.Warning"
    />
    <FSSnackbar
      v-model="snackbar4"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.this-is-an-informational-message', 'This is an informational message.')"
      icon="mdi-information"
      :color="ColorEnum.Primary"
      variant="standard"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SnackbarVariations",
  setup() {
    const snackbar1 = ref(false);
    const snackbar2 = ref(false);
    const snackbar3 = ref(false);
    const snackbar4 = ref(false);

    return {
      ColorEnum,
      snackbar1,
      snackbar2,
      snackbar3,
      snackbar4
    };
  }
});
</script>
