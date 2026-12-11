<template>
  <div
    :class="classes"
    :style="style"
    v-bind="$attrs"
  >
    <span>
      <slot>
        {{ props.label }}
      </slot>
    </span>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, type StyleValue } from "vue";

import { useBreakpoints, useSlots } from "@dative-gpi/foundation-shared-components/composables";

export default defineComponent({
  name: "FSSpan",
  props: {
    label: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    font: {
      type: String as PropType<"text-h1" | "text-h2" | "text-h3" | "text-body" | "text-button" | "text-overline" | "text-formula">,
      required: false,
      default: "text-body"
    },
    lineClamp: {
      type: Number,
      required: false,
      default: 1
    },
    ellipsis: {
      type: Boolean,
      required: false,
      default: true
    },
    align: {
      type: String as PropType<"left" | "center" | "right">,
      required: false,
      default: "left"
    },
    wordBreak: {
      type: String as PropType<"normal" | "break-all" | "keep-all" | "break-word">,
      required: false,
      default: "normal"
    },
  },
  setup(props) {
    const { fontStyles } = useBreakpoints();
    const { slots } = useSlots();

    const style = computed((): StyleValue => ({
      "--fs-span-text-align": props.align,
      "--fs-span-line-clamp": props.lineClamp.toString(),
      "--fs-span-word-break": props.wordBreak,
      ...fontStyles.value
    }));

    const classes = computed((): string[] => {
      const classNames = ["fs-span", props.font];
      if (!slots.default) {
        classNames.push("fs-span-pre-wrap");
      }
      if (props.lineClamp > 1) {
        classNames.push("fs-span-line-clamp");
      }
      else if (props.ellipsis) {
        classNames.push("fs-span-ellipsis");
      }
      if (props.wordBreak !== "normal") {
        classNames.push("fs-span-word-break");
      }
      return classNames;
    });

    return {
      props,
      classes,
      style
    };
  }
});
</script>