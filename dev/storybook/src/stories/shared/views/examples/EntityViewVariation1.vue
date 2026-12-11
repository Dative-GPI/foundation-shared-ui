<template>
  <FSCol
    gap="10px"
  >
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSEntityView
        title="MIZAR CDC"
        subtitle="93000000000000128751"
        :description="null"
        :imageId="null"
        :imageCover="true"
        icon="mdi-chemical-weapon"
        :color="ColorEnum.Primary"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "EntityViewVariation1",
  setup() {
    return {
      ColorEnum
    };
  }
});
</script>
