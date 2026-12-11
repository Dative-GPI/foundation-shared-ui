<template>
  <FSCol
    gap="16px"
  >
    <FSSlider
      :label="$tr('ui.css-vars.position', 'Position')"
      :min="0"
      :max="300"
      :step="10"
      v-model="position"
    />
    <!-- La position change à chaque déplacement du curseur : `v-css-vars` l'écrit sur l'élément sans re-rendre l'exemple. -->
    <div
      v-css-vars="() => ({ '--position': sizeToVar(position) })"
      data-testid="moved-box"
      style="width: 64px; height: 64px; border-radius: 8px; background: #1E88E5; transform: translateX(var(--position));"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { vCssVars } from "@dative-gpi/foundation-shared-components/directives";
import { sizeToVar } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "CssVarsPosition",
  directives: {
    cssVars: vCssVars
  },
  setup() {
    const position = ref(0);

    return {
      position,
      sizeToVar
    };
  }
});
</script>
