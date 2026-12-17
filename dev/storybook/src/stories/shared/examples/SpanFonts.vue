<template>
  <FSCol
    gap="16px"
  >
    <FSSpan
      font="text-h1"
      :label="$tr('ui.examples.heading-1', 'Heading 1')"
    />
    <FSSpan
      font="text-h2"
      :label="$tr('ui.examples.heading-2', 'Heading 2')"
    />
    <FSSpan
      font="text-h3"
      :label="$tr('ui.examples.heading-3', 'Heading 3')"
    />
    <FSSpan
      font="text-body"
      :label="$tr('ui.examples.body', 'Body')"
    />
    <FSSpan
      font="text-button"
      :label="$tr('ui.examples.button', 'Button')"
    />
    <FSSpan
      font="text-overline"
      :label="$tr('ui.examples.overline', 'Overline')"
    />
    <FSSpan
      font="text-formula"
      :label="$tr('ui.examples.formula', 'Formula')"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SpanFonts"
});
</script>
