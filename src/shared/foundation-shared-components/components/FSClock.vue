<template>
  <FSCol>
    <FSRow
      align="center-center"
      :wrap="false"
    >
      <v-text-field
        class="fs-clock-field"
        variant="outlined"
        type="number"
        hide-details
        :style="style"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :modelValue="actualHours.toString().padStart(2, '0')"
        @update:modelValue="onChangeHours"
      />
      :
      <v-text-field
        class="fs-clock-field"
        variant="outlined"
        type="number"
        hide-details
        :style="style"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :modelValue="actualMinutes.toString().padStart(2, '0')"
        @update:modelValue="onChangeMinutes"
      />
    </FSRow>
    <FSCol
      v-if="props.slider"
    >
      <FSSlider
        :label="$tr('ui.common.hours', 'Hours')"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :color="props.color"
        :step="1"
        :max="23"
        :min="0"
        v-model="actualHours"
      />
      <FSSlider
        :label="$tr('ui.common.minutes', 'Minutes')"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :color="props.color"
        :step="1"
        :max="59"
        :min="0"
        v-model="actualMinutes"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, type StyleValue, watch } from "vue";

import { useBreakpoints, useColors } from "@dative-gpi/foundation-shared-components/composables";
import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";

import FSSlider from "./FSSlider.vue";
import FSCol from "./FSCol.vue";
import FSRow from "./FSRow.vue";

export default defineComponent({
  name: "FSClock",
  components: {
    FSSlider,
    FSCol,
    FSRow
  },
  props: {
    modelValue: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Primary
    },
    date: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    readonly: {
      type: Boolean,
      required: false,
      default: false
    },
    slider: {
      type: Boolean,
      required: false,
      default: true
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { epochToLongDateFormat } = useDateFormat();
    const { isMobileSized } = useBreakpoints();
    const { getColors } = useColors();

    const colors = computed(() => getColors(props.color));
    const backgrounds = getColors(ColorEnum.Background);
    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const actualHours = ref(0);
    const actualMinutes = ref(0);

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-clock-field-cursor"             : "default",
          "--fs-clock-field-background-color"   : backgrounds.base,
          "--fs-clock-field-border-color"       : lights.base,
          "--fs-clock-field-color"              : lights.dark,
          "--fs-clock-field-active-border-color": lights.base,
          "--fs-font-font-size"                 : isMobileSized.value ? "12px" : "14px",
          "--fs-font-line-height"               : isMobileSized.value ? "16px" : "20px",
          "--fs-font-letter-spacing"            : isMobileSized.value ? "-0.36px" : "-0.42px",
          "--fs-base-field-input-height"        : isMobileSized.value ? "34px" : "38px"
        };
      }
      return {
        "--fs-clock-field-cursor"             : "text",
        "--fs-clock-field-background-color"   : colors.value.light,
        "--fs-clock-field-border-color"       : colors.value.base,
        "--fs-clock-field-color"              : darks.base,
        "--fs-clock-field-active-border-color": colors.value.dark,
        "--fs-font-font-size"                 : isMobileSized.value ? "12px" : "14px",
        "--fs-font-line-height"               : isMobileSized.value ? "16px" : "20px",
        "--fs-font-letter-spacing"            : isMobileSized.value ? "-0.36px" : "-0.42px",
        "--fs-base-field-input-height"        : isMobileSized.value ? "34px" : "38px"
      };
    });

    const onChangeHours = (value: string): void => {
      let number = parseInt(value);
      if (isNaN(number) || !isFinite(number)) {
        return;
      }
      number = Math.min(23, Math.max(0, number));
      actualHours.value = number;
    };

    const onChangeMinutes = (value: string): void => {
      let number = parseInt(value);
      if (isNaN(number) || !isFinite(number)) {
        return;
      }
      number = Math.min(59, Math.max(0, number));
      actualMinutes.value = number;
    };

    const reset = (): void => {
      actualHours.value = props.modelValue ? Math.floor(props.modelValue / (60 * 60 * 1000)) : 0;
      actualMinutes.value = props.modelValue ? Math.floor((props.modelValue % (60 * 60 * 1000)) / (60 * 1000)) : 0;
    };

    watch(() => props.modelValue, () => {
      if (
        actualHours.value !== (props.modelValue ? Math.floor(props.modelValue / (60 * 60 * 1000)) : 0) ||
        actualMinutes.value !== (props.modelValue ? Math.floor((props.modelValue % (60 * 60 * 1000)) / (60 * 1000)) : 0)
      ) {
        reset();
      }
    }, { immediate: true });

    watch([actualHours, actualMinutes], () => {
      emit("update:modelValue", (actualHours.value * 60 * 60 * 1000) + (actualMinutes.value * 60 * 1000));
    });

    return {
      props,
      style,
      actualHours,
      actualMinutes,
      onChangeHours,
      onChangeMinutes,
      epochToLongDateFormat
    };
  }
});
</script>