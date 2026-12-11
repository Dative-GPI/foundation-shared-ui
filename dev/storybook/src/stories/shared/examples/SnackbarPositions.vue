<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.top', 'Top')"
      @click="snackbarTop = true"
    />
    <FSButton
      :label="$tr('ui.examples.bottom', 'Bottom')"
      @click="snackbarBottom = true"
    />
    <FSButton
      :label="$tr('ui.examples.top-right', 'Top Right')"
      @click="snackbarTopRight = true"
    />
    <FSButton
      :label="$tr('ui.examples.bottom-left', 'Bottom Left')"
      @click="snackbarBottomLeft = true"
    />
    <FSSnackbar
      v-model="snackbarTop"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-top', 'Message at top')"
      location="top"
    />
    <FSSnackbar
      v-model="snackbarBottom"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-bottom', 'Message at bottom')"
      location="bottom"
    />
    <FSSnackbar
      v-model="snackbarTopRight"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-top-right', 'Message at top right')"
      location="top right"
    />
    <FSSnackbar
      v-model="snackbarBottomLeft"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-bottom-left', 'Message at bottom left')"
      location="bottom left"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SnackbarPositions",
  setup() {
    const snackbarTop = ref(false);
    const snackbarBottom = ref(false);
    const snackbarTopRight = ref(false);
    const snackbarBottomLeft = ref(false);

    return {
      snackbarBottom,
      snackbarBottomLeft,
      snackbarTop,
      snackbarTopRight
    };
  }
});
</script>
