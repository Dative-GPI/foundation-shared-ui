<template>
  <FSCol
    gap="10px"
  >
    <FSCol>
      <FSImage
        imageId="1"
        :cover="false"
        :aspectRatio="1"
        :height="80"
      />
      <FSImage
        imageId="1"
        height="80px"
        width="80px"
      />
      <FSImage
        imageId="1"
        height="80px"
        width="100%"
      />
      <FSImage
        imageId="1"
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
  name: "ImageImageId"
});
</script>
