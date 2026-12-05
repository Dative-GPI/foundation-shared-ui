<template>
  <FSCol
    gap="16px"
  >
    <FSCol>
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.text-in-slot", "Text in the slot: line breaks and tabs are collapsed") }}
      </FSText>
      <FSSpan
        font="text-body"
      >
        Jumped a line
        Again	Tabulated   3 Spaces
      </FSSpan>
    </FSCol>
    <FSDivider />
    <FSCol>
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.text-in-v-text", "Text in v-text: line breaks and tabs are kept") }}
      </FSText>
      <FSSpan
        font="text-body"
        v-text="text"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextsVTextDirective",
  setup() {
    const text = "\r\nJumped a line\r\nAgain\tTabulated   3 Spaces";

    return {
      text
    };
  }
});
</script>
