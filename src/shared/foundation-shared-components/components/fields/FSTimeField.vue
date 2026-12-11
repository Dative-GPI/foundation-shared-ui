<template>
  <FSBaseField
    :description="props.description"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :label="props.label"
    :messages="messages"
    v-bind="rootAttrs($attrs)"
  >
    <FSRow>
      <FSNumberField
        :validationValue="props.modelValue"
        :disabled="props.disabled"
        :validateOn="validateOn"
        :rules="props.rules"
        :hideHeader="true"
        :messages="messages"
        :modelValue="actualParts.time"
        @update:modelValue="update({ time: $event })"
        v-bind="innerAttrs($attrs)"
      >
        <template
          v-for="(_, name) in numberSlots"
          v-slot:[name]="slotData"
        >
          <slot
            :name="name"
            v-bind="slotData"
          />
        </template>
      </FSNumberField>
      <FSSelectField
        class="fs-time-field-select"
        :disabled="props.disabled"
        :hideHeader="true"
        :clearable="false"
        :items="timeScale"
        :modelValue="actualParts.unit"
        @update:modelValue="update({ unit: $event })"
      >
        <template
          v-for="(_, name) in selectSlots"
          v-slot:[name]="slotData"
        >
          <slot
            :name="name"
            v-bind="slotData"
          />
        </template>
      </FSSelectField>
    </FSRow>
  </FSBaseField>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, type StyleValue } from "vue";

import { useColors, useCompositeValue, useRules, useSlots } from "@dative-gpi/foundation-shared-components/composables";
import { getTimeScaleIndex, timeScale, innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSNumberField from "./FSNumberField.vue";
import FSSelectField from "./FSSelectField.vue";
import FSBaseField from "./FSBaseField.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSTimeField",
  inheritAttrs: false,
  components: {
    FSNumberField,
    FSSelectField,
    FSBaseField,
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
      type: Number as PropType<number | null>,
      required: false,
      default: null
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
    rules: {
      type: Array as PropType<any[]>,
      required: false,
      default: () => []
    },
    messages: {
      type: Array as PropType<string[] | null>,
      required: false,
      default: null
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { validateOn, getMessages } = useRules();
    const { getColors } = useColors();
    const { slots } = useSlots();

    delete slots.label;
    delete slots.description;

    const errors = getColors(ColorEnum.Error);
    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);
    
    // Champ composé (nombre + unité ; la valeur est en secondes) : vidé, le nombre donne `null`, et l'unité choisie
    // reste affichée.
    const { actualParts, update } = useCompositeValue<number, { time: number | null, unit: number }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => {
        if (value == null) {
          return { time: null, unit: timeScale[0].id };
        }
        const unit = timeScale[getTimeScaleIndex(value)].id;
        return { time: value / unit, unit };
      },
      toValue: (parts) => parts.time == null ? null : parts.time * parts.unit,
      emit: (value) => emit("update:modelValue", value)
    });

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-time-field-cursor"             : "default",
          "--fs-time-field-border-color"       : lights.base,
          "--fs-time-field-color"              : lights.dark,
          "--fs-time-field-active-border-color": lights.base
        };
      }
      return {
        "--fs-time-field-cursor"             : "text",
        "--fs-time-field-border-color"       : lights.dark,
        "--fs-time-field-color"              : darks.base,
        "--fs-time-field-active-border-color": darks.dark,
        "--fs-time-field-error-color"        : errors.base,
        "--fs-time-field-error-border-color" : errors.base
      };
    });

    const numberSlots = computed((): any => {
      return Object.keys(slots).filter(k => k.startsWith("number-")).reduce((acc, key) => {
        acc[key.substring("number-".length)] = slots[key];
        return acc;
      }, {} as Record<string, any>);
    });

    const selectSlots = computed((): any => {
      return Object.keys(slots).filter(k => k.startsWith("select-")).reduce((acc, key) => {
        acc[key.substring("select-".length)] = slots[key];
        return acc;
      }, {} as Record<string, any>);
    });

    const messages = computed((): string[] => props.messages ?? getMessages(props.modelValue, props.rules));

    return {
      innerAttrs,
      rootAttrs,
      props,
      actualParts,
      numberSlots,
      selectSlots,
      validateOn,
      update,
      timeScale,
      messages,
      style
    };
  }
});
</script>
