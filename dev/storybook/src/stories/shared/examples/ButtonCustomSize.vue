<template>
  <FSRow
    width="200px"
  >
    <FSButton
      variant="full"
      width="100%"
      :label="$tr('ui.button-custom-size.long-label', 'A button with a long label that wraps')"
      :color="ColorEnum.Primary"
    />
    <FSButton
      icon="mdi-delete"
      direction="column"
      height="200px"
      width="100%"
      variant="full"
      :label="$tr('ui.common.remove', 'Remove')"
      :color="ColorEnum.Error"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonCustomSize",
  setup() {
    return {
      ColorEnum
    };
  }
});
</script>
