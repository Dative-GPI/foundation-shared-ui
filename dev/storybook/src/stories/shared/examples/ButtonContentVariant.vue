<template>
  <FSCard
    padding="12px"
    :variant="CardVariants.Standard"
    :color="ColorEnum.Primary"
  >
    <template
      #default="{ contentVariant }"
    >
      <FSRow
        align="center-center"
      >
        <FSIcon
          :color="ColorEnum.Success"
          :variant="contentVariant"
        >
          mdi-plus-circle-outline
        </FSIcon>
        <FSText
          :color="ColorEnum.Warning"
          :variant="contentVariant"
        >
          {{ $tr("ui.common.create", "Create") }}
        </FSText>
      </FSRow>
    </template>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { CardVariants, ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonContentVariant",
  setup() {
    return {
      CardVariants,
      ColorEnum
    };
  }
});
</script>
