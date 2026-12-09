<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-multi-line', 'Show multi-line')"
      @click="snackbar = true"
    />
    <FSSnackbar
      v-model="snackbar"
      :text="$tr('ui.examples.this-is-a-longer-message-that', 'This is a longer message that might need multiple lines to display all the information properly. This is a longer message that might need multiple lines to display all the information properly.')"
      icon="mdi-information"
      :multiLine="true"
      :closeButton="true"
      :timeout="7000"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SnackbarMultiLine",
  setup() {
    const snackbar = ref(false);

    return {
      snackbar
    };
  }
});
</script>
