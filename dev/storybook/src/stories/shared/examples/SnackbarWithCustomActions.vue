<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-with-action', 'Show with action')"
      @click="show"
    />
    <FSText
      v-if="undone"
    >
      {{ $tr("ui.examples.deletion-undone", "Deletion undone") }}
    </FSText>
    <FSSnackbar
      v-model="snackbar"
      :text="$tr('ui.examples.item-deleted', 'Item deleted')"
      icon="mdi-delete"
      :color="ColorEnum.Error"
      :timeout="10000"
    >
      <template
        #actions
      >
        <FSButton
          :label="$tr('ui.examples.undo', 'UNDO')"
          variant="standard"
          @click="handleUndo"
        />
      </template>
    </FSSnackbar>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SnackbarWithCustomActions",
  setup() {
    const snackbar = ref(false);
    const undone = ref(false);

    const show = (): void => {
      undone.value = false;
      snackbar.value = true;
    };

    const handleUndo = (): void => {
      undone.value = true;
      snackbar.value = false;
    };

    return {
      ColorEnum,
      snackbar,
      undone,
      handleUndo,
      show
    };
  }
});
</script>
