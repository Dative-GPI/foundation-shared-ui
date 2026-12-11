<template>
  <FSBaseField
    :description="props.description"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :label="props.label"
    :messages="messages"
  >
    <FSRow
      :wrap="false"
      align="center-left"
    >
      <FSNumberField
        suffix="h"
        :hideHeader="true"
        :modelValue="actualParts.hours"
        :disabled="props.disabled"
        :rules="[() => messages.length === 0 || '']"
        @update:modelValue="update({ hours: $event })"
      />
      <FSSpan>:</FSSpan>
      <FSNumberField
        suffix="min"
        :hideHeader="true"
        :disabled="props.disabled"
        :rules="[() => messages.length === 0 || '']"
        :modelValue="actualParts.minutes"
        @update:modelValue="update({ minutes: clampMinutes($event) })"
      />
    </FSRow>
  </FSBaseField>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { NumberRules } from "@dative-gpi/foundation-shared-components/models";
import { useCompositeValue, useRules } from "@dative-gpi/foundation-shared-components/composables";

import FSNumberField from "./FSNumberField.vue";
import FSBaseField from "./FSBaseField.vue";
import FSSpan from "../FSSpan.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSDurationField",
  components: {
    FSNumberField,
    FSBaseField,
    FSSpan,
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
    maxDuration: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    },
    minDuration: {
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
    const { getMessages } = useRules();
    const MS_PER_MINUTE = 60 * 1000;
    const MS_PER_HOUR = 60 * MS_PER_MINUTE;

    // Champ composé (heures + minutes) : les parties s'additionnent, une partie vide vaut donc 0 quand l'autre est
    // remplie (30 minutes, heures vides : 30 minutes) ; les deux vides, pas de durée.
    const { actualParts, update } = useCompositeValue<number, { hours: number | null, minutes: number | null }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => value == null
        ? { hours: null, minutes: null }
        : { hours: Math.floor(value / MS_PER_HOUR), minutes: Math.floor((value % MS_PER_HOUR) / MS_PER_MINUTE) },
      toValue: (parts) => parts.hours == null && parts.minutes == null
        ? null
        : (parts.hours ?? 0) * MS_PER_HOUR + (parts.minutes ?? 0) * MS_PER_MINUTE,
      emit: (value) => emit("update:modelValue", value)
    });

    const durationRules = computed(() => {
      const rules: any[] = [...props.rules];
      if (props.required) {
        rules.push(NumberRules.required());
      }
      if (props.minDuration != null) {
        const minHours = Math.floor(props.minDuration / MS_PER_HOUR);
        const minMinutes = Math.floor((props.minDuration % MS_PER_HOUR) / MS_PER_MINUTE);
        const label = minHours > 0 ? `${minHours}h${minMinutes.toString().padStart(2, "0")}` : `${minMinutes}min`;
        rules.push((v: any) => (v != null && v >= props.minDuration!) || `Min. ${label}`);
      }
      if (props.maxDuration != null) {
        const maxHours = Math.floor(props.maxDuration / MS_PER_HOUR);
        const maxMinutes = Math.floor((props.maxDuration % MS_PER_HOUR) / MS_PER_MINUTE);
        const label = maxHours > 0 ? `${maxHours}h${maxMinutes.toString().padStart(2, "0")}` : `${maxMinutes}min`;
        rules.push((v: any) => (v != null && v <= props.maxDuration!) || `Max. ${label}`);
      }
      return rules;
    });

    const messages = computed((): string[] => props.messages ?? getMessages(props.modelValue, durationRules.value));

    const clampMinutes = (value: number | null): number | null => value == null ? null : Math.min(59, Math.max(0, value));

    return {
      props,
      NumberRules,
      actualParts,
      durationRules,
      messages,
      clampMinutes,
      update
    };
  }
});
</script>
