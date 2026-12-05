<template>
  <FSCol>
    <FSSpan
      font="text-h1"
    >
      text-h1
    </FSSpan>
    <FSSpan
      font="text-h2"
    >
      text-h2
    </FSSpan>
    <FSSpan
      font="text-h3"
    >
      text-h3
    </FSSpan>
    <FSSpan
      font="text-body"
    >
      text-body
    </FSSpan>
    <FSSpan
      font="text-button"
    >
      text-button
    </FSSpan>
    <FSSpan
      font="text-overline"
    >
      text-overline
    </FSSpan>
    <FSSpan
      font="text-formula"
    >
      text-formula
    </FSSpan>
    <FSText
      font="text-formula"
    >
      {{ $tr("ui.examples.f-x-a-x-b", "f(x) = a * x + b") }}
    </FSText>
    <FSCol
      width="50px"
    >
      <FSSpan
        font="text-h3"
        wordBreak="break-word"
        :ellipsis="false"
      >
        {{ $tr("ui.examples.longgg-text-span", "longgg text Span") }}
      </FSSpan>
    </FSCol>
    <FSCol
      width="50px"
    >
      <FSText
        font="text-body"
        wordBreak="break-word"
        :ellipsis="false"
      >
        {{ $tr("ui.examples.long-textttttt-text", "long textttttt Text") }}
      </FSText>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextsAllFonts",
});
</script>
