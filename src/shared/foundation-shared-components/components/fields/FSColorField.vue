<template>
  <FSBaseField
    class="fs-color-field"
    :description="props.description"
    :hideHeader="props.hideHeader"
    :disabled="props.disabled"
    :required="props.required"
    :label="props.label"
    :width="props.width"
    :style="style"
    :modelValue="actualColor"
    v-bind="$attrs"
  >
    <FSCard
      :id="activatorId"
      padding="8px"
      width="100%"
      :class="{ 'fs-color-field-disabled': props.disabled }"
    >
      <FSRow
        align="center-center"
      >
        <FSIcon
          icon="mdi-circle-half"
          size="20px"
          :color="actualColor"
        />
        <FSText
          font="text-overline"
        >
          {{ actualColor }}
        </FSText>
      </FSRow>
    </FSCard>
  </FSBaseField>
  <FSMenu
    origin="top left"
    min-width="300px"
    :activator="`#${activatorId}`"
    :closeOnContentClick="false"
    :modelValue="menu && !props.disabled"
    @update:modelValue="menu = $event"
  >
    <FSCard
      :elevation="true"
      :border="false"
    >
      <FSCol
        width="fill"
      >
        <v-color-picker
          v-if="!props.onlyBaseColors"
          class="fs-color-field-picker"
          mode="hexa"
          :modes="props.allowOpacity ? ['hexa', 'rgba'] : ['hex', 'rgb']"
          :elevation="0"
          :modelValue="fullColor"
          @update:modelValue="onSubmit"
        />
        <v-color-picker
          v-else
          class="fs-color-field-picker"
          swatches-max-height="400px"
          show-swatches
          hide-sliders
          hide-canvas
          hide-inputs
          :swatches="getBasePaletteColors()"
          :elevation="0"
          :modelValue="fullColor"
          @update:modelValue="onSubmit"
        />
      </FSCol>
    </FSCard>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, type StyleValue, watch } from "vue";

import { getPercentageFromHex, getHexFromPercentage } from "@dative-gpi/foundation-shared-components/utils";
import { useColors, useSlots } from "@dative-gpi/foundation-shared-components/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSBaseField from "./FSBaseField.vue";
import FSCard from "../FSCard.vue";
import FSIcon from "../FSIcon.vue";
import FSText from "../FSText.vue";
import FSMenu from "../FSMenu.vue";
import FSRow from "../FSRow.vue";
import FSCol from "../FSCol.vue";

export default defineComponent({
  name: "FSColorField",
  components: {
    FSBaseField,
    FSMenu,
    FSText,
    FSCard,
    FSIcon,
    FSCol,
    FSRow
  },
  props: {
    label: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    description: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    modelValue: {
      type: String as PropType<string | null>,
      required: false,
      default: "#000000"
    },
    opacityValue: {
      type: Number,
      required: false,
      default: 1
    },
    hideHeader: {
      type: Boolean,
      required: false,
      default: false
    },
    required: {
      type: Boolean,
      required: false,
      default: false
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    allowOpacity: {
      type: Boolean,
      required: false,
      default: true
    },
    onlyBaseColors: {
      type: Boolean,
      required: false,
      default: false
    },
    width: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: "fill"
    }
  },
  emits: ["update", "update:modelValue", "update:opacity"],
  setup(props, { emit }) {
    const { getColors, getBasePaletteColors } = useColors();
    const { slots } = useSlots();
    const activatorId = `activator-${Math.random().toString(36).substring(7)}`;

    delete slots.description;

    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const menu = ref(false);

    const actualColor = ref("#000000");
    const actualOpacity = ref("00");
    const fullColor = ref("#00000000");

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-color-field-cursor"             : "default",
          "--fs-color-field-border-color"       : lights.base,
          "--fs-color-field-color"              : lights.dark,
          "--fs-color-field-colorvalue"         : fullColor.value,
        };
      }
      return {
        "--fs-color-field-cursor"             : "pointer",
        "--fs-color-field-border-color"       : lights.dark,
        "--fs-color-field-color"              : darks.base,
        "--fs-color-field-colorvalue"         : fullColor.value,
      };
    });

    const onSubmit = (value: string) => {
      actualColor.value = value.substring(0, 7);
      actualOpacity.value = value.length === 9 ? value.substring(7, 9) : "FF";
      fullColor.value = actualColor.value + actualOpacity.value;
      emit("update:modelValue", actualColor.value);
      emit("update:opacity", getPercentageFromHex(actualOpacity.value));
      emit("update", { modelValue: actualColor.value, opacity: getPercentageFromHex(actualOpacity.value) });
    };

    const reset = (): void => {
      if (props.modelValue) {
        actualColor.value = getColors(props.modelValue)["base"];
        actualOpacity.value = getHexFromPercentage(props.opacityValue);
        fullColor.value = actualColor.value + actualOpacity.value;
      }
      else {
        actualColor.value = "#000000";
        actualOpacity.value = "00";
        fullColor.value = "#00000000";
      }
    };

    watch(() => props.modelValue, () => {
      reset();
    }, { immediate: true });

    return {
      props,
      getPercentageFromHex,
      getBasePaletteColors,
      actualOpacity,
      activatorId,
      actualColor,
      fullColor,
      ColorEnum,
      onSubmit,
      style,
      menu
    };
  }
});
</script>