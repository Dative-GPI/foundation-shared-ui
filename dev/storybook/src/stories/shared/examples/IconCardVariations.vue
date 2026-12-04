<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSIconCard
      v-for="value in values"
      :key="value.id"
      v-bind="value"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { CardVariants } from "@dative-gpi/foundation-shared-components/models";

const values = [
  { id: "1", iconColor: "#FF0000", iconVariant: "base" as const, backgroundColor: ["#0000FF", "#FFFFFF"], backgroundVariant: CardVariants.Gradient },
  { id: "2" },
  { id: "3", icon: "mdi-account", backgroundColor: ["#0000FF"], backgroundVariant: CardVariants.Standard },
  { id: "4", icon: "mdi-account", backgroundColor: ["#0000FF", "#FF0000"], backgroundVariant: CardVariants.Gradient },
  { id: "5", icon: "mdi-account", backgroundColor: ["#0000FF"], backgroundVariant: CardVariants.Full },
  { id: "6", icon: "mdi-account", backgroundColor: "#FFFF8F", backgroundVariant: CardVariants.Full },
  { id: "7", icon: "mdi-account", backgroundColor: ["#FFFF8F", "#FF0000"], backgroundVariant: CardVariants.Gradient },
  { id: "8", icon: "mdi-account", backgroundColor: ["#FFFF8F", "#FF0000", "#FFFF8F"], backgroundVariant: CardVariants.Gradient },
  { id: "9", icon: "mdi-account", backgroundColor: ["#FF0000", "#FFFF8F", "#FF0000"], backgroundVariant: CardVariants.Gradient }
];

export default defineComponent({
  name: "IconCardVariations",
  setup() {
    return {
      values
    };
  }
});
</script>
