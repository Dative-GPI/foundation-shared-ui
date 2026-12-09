<template>
  <FSCol
    gap="10px"
  >
    <FSCol>
      <FSImage
        source="https://products.dative-gpi.io/api/foundation/shared/v1/images/8da71ca6-3e31-47b2-93e6-a7a026ea062a/raw"
        :cover="false"
        :aspectRatio="1"
        :height="80"
      />
      <FSImage
        source="https://products.dative-gpi.io/api/foundation/shared/v1/images/8da71ca6-3e31-47b2-93e6-a7a026ea062a/raw"
        height="80px"
        width="80px"
      />
      <FSImage
        source="https://products.dative-gpi.io/api/foundation/shared/v1/images/8da71ca6-3e31-47b2-93e6-a7a026ea062a/raw"
        height="80px"
        width="100%"
      />
      <FSImage
        source="https://products.dative-gpi.io/api/foundation/shared/v1/images/8da71ca6-3e31-47b2-93e6-a7a026ea062a/raw"
        :cover="false"
        height="80px"
        width="100%"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ImageSource"
});
</script>
