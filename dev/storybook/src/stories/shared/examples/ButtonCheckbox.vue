<template>
  <FSCol>
    <FSButtonCheckbox
      :label="$tr('ui.button-checkbox.default', 'Checkbox')"
      v-model="checked"
    />
    <FSButtonCheckbox
      :label="$tr('ui.button-checkbox.colored', 'Checkbox colored')"
      :color="ColorEnum.Success"
      v-model="coloredChecked"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonCheckbox",
  setup() {
    const checked = ref(false);
    const coloredChecked = ref(false);

    return {
      ColorEnum,
      coloredChecked,
      checked
    };
  }
});
</script>
