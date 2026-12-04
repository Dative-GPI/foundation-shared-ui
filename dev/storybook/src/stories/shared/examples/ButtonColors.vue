<template>
  <FSCol>
    <FSRow>
      <FSButton
        v-for="color in colors"
        icon="mdi-pencil"
        :key="color"
        :label="color"
        :color="color"
      />
    </FSRow>
    <FSRow>
      <FSButton
        v-for="color in colors"
        icon="mdi-pencil"
        variant="full"
        :key="color"
        :label="color"
        :color="color"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonColors",
  setup() {
    const colors = [ColorEnum.Light, ColorEnum.Dark, ColorEnum.Primary, ColorEnum.Warning, ColorEnum.Error, ColorEnum.Success];

    return {
      colors
    };
  }
});
</script>
