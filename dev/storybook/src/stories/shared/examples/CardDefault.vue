<template>
  <FSCard
    padding="16px"
    :clickable="false"
  >
    <FSSpan>
      {{ $tr("ui.examples.i-am-a-card-content", "I am a card content") }}
    </FSSpan>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "CardDefault"
});
</script>
