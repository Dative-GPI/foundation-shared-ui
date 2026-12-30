<template>
  <FSColor
    class="fs-color-icon"
    :color="props.color"
    :border="false"
    :height="actualSize"
    :width="actualSize"
    :disableHoverStyle="true"
  >
    <FSRow
      align="center-center"
    >
      <FSIcon
        :color="props.color"
        :size="iconSize"
      >
        <slot />
      </FSIcon>
    </FSRow>  
  </FSColor>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import { sizeToVar } from "../utils";
import { colorIconSizes } from "./colorIconSizes";

import FSColor from "./FSColor.vue";
import FSIcon from "./FSIcon.vue";
import FSRow from "./FSRow.vue";

export default defineComponent({
  name: "FSColorIcon",
  components: {
    FSColor,
    FSIcon,
    FSRow
  },
  props: {
    size: {
      type: [Array, String, Number] as PropType<"s" | "m" | "l" | string[] | number[] | string | number | null>,
      required: false,
      default: "m"
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Dark
    },
    padding: {
      type: [String, Number] as PropType<string | number>,
      required: false,
      default: "8px"
    }
  },
  setup(props) {
    const actualSize = computed((): string[] | number[] | string | number | null => {
      switch(props.size) {
        case "s":
        case "m":
        case "l":
          return colorIconSizes[props.size];
        default: return props.size;
      }
    });

    const iconSize = computed((): string => {
      switch(props.size) {
        case "s": 
        case "m": 
        case "l":
          return props.size;
        default: return `calc(${sizeToVar(props.size)} - ${sizeToVar(props.padding)})`;
      }
    });

    return {
      props,
      actualSize,
      iconSize
    };
  }
});
</script>