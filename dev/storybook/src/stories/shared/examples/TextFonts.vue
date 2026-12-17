<template>
  <FSCol
    gap="16px"
  >
    <FSText
      font="text-h1"
      :label="$tr('ui.examples.heading-1', 'Heading 1')"
    />
    <FSText
      font="text-h2"
      :label="$tr('ui.examples.heading-2', 'Heading 2')"
    />
    <FSText
      font="text-h3"
      :label="$tr('ui.examples.heading-3', 'Heading 3')"
    />
    <FSText
      font="text-body"
      :label="$tr('ui.examples.body', 'Body')"
    />
    <FSText
      font="text-button"
      :label="$tr('ui.examples.button', 'Button')"
    />
    <FSText
      font="text-overline"
      :label="$tr('ui.examples.overline', 'Overline')"
    />
    <FSText
      font="text-formula"
      :label="$tr('ui.examples.formula', 'Formula')"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextFonts"
});
</script>
