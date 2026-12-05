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
        :modelValue="hours.toString().padStart(2, '0')"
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
        :modelValue="minutes.toString().padStart(2, '0')"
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
        :modelValue="hours"
        @update:modelValue="onUpdateHours"
      />
      <FSSlider
        :label="$tr('ui.common.minutes', 'Minutes')"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :color="props.color"
        :step="1"
        :max="59"
        :min="0"
        :modelValue="minutes"
        @update:modelValue="onUpdateMinutes"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, type StyleValue } from "vue";

import { useBreakpoints, useColors } from "@dative-gpi/foundation-shared-components/composables";
import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";

import FSSlider from "./FSSlider.vue";
import FSCol from "./FSCol.vue";
import FSRow from "./FSRow.vue";

const MS_PER_MINUTE = 60 * 1000;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;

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

    // Heures et minutes ont toujours une valeur : rien à garder localement, elles se lisent dans la valeur et chaque
    // changement émet la nouvelle valeur.
    const hours = computed((): number => props.modelValue ? Math.floor(props.modelValue / MS_PER_HOUR) : 0);
    const minutes = computed((): number => props.modelValue ? Math.floor((props.modelValue % MS_PER_HOUR) / MS_PER_MINUTE) : 0);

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

    const onUpdateHours = (value: number): void => {
      emit("update:modelValue", value * MS_PER_HOUR + minutes.value * MS_PER_MINUTE);
    };

    const onUpdateMinutes = (value: number): void => {
      emit("update:modelValue", hours.value * MS_PER_HOUR + value * MS_PER_MINUTE);
    };

    // Texte saisi : ignoré s'il n'est pas un nombre, borné sinon.
    const onChangeHours = (value: string): void => {
      const number = parseInt(value);
      if (!isNaN(number)) {
        onUpdateHours(Math.min(23, Math.max(0, number)));
      }
    };

    const onChangeMinutes = (value: string): void => {
      const number = parseInt(value);
      if (!isNaN(number)) {
        onUpdateMinutes(Math.min(59, Math.max(0, number)));
      }
    };

    return {
      props,
      style,
      hours,
      minutes,
      onChangeHours,
      onChangeMinutes,
      onUpdateHours,
      onUpdateMinutes,
      epochToLongDateFormat
    };
  }
});
</script>