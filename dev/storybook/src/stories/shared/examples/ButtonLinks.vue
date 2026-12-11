<template>
  <FSCol>
    <FSButton
      :label="$tr('ui.button-links.route', 'Using a route')"
      :to="{ name: 'Home', params: { deviceId: '1' }, query: { search: 'Device' } }"
    />
    <FSButton
      href="https://www.google.fr"
      :label="$tr('ui.button-links.url', 'Using an URL')"
    />
    <FSButton
      href="https://www.google.fr"
      icon="mdi-google"
      variant="icon"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ButtonLinks"
});
</script>
