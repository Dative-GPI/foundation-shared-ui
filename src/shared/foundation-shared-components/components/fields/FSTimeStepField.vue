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
        :modelValue="actualParts.value"
        @update:modelValue="update({ value: $event })"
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
        :items="units"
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
import { computed, defineComponent, type PropType } from "vue";

import type { TimeUnit } from "@dative-gpi/foundation-shared-domain/enums";

import { useCompositeValue, useRules, useSlots } from "@dative-gpi/foundation-shared-components/composables";
import { timeSteps, innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";

import FSNumberField from "./FSNumberField.vue";
import FSSelectField from "./FSSelectField.vue";
import FSBaseField from "./FSBaseField.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSTimeStepField",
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
      type: Object as PropType<{ value: number, unit: TimeUnit } | null>,
      required: false,
      default: null
    },
    allowedUnits: {
      type: Array as PropType<TimeUnit[]>,
      required: false,
      default: () => []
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
    const { slots } = useSlots();

    delete slots.label;
    delete slots.description;

    const numberSlots = computed((): any => {
      return Object.keys(slots).filter(k => k.startsWith("number-")).reduce((acc, key) => {
        acc[key.substring("number-".length)] = slots[key];
        return acc;
      }, {} as {[index: string]: any});
    });

    const selectSlots = computed((): any => {
      return Object.keys(slots).filter(k => k.startsWith("select-")).reduce((acc, key) => {
        acc[key.substring("select-".length)] = slots[key];
        return acc;
      }, {} as {[index: string]: any});
    });

    const messages = computed((): string[] => props.messages ?? getMessages(props.modelValue, props.rules));

    const units = computed(() => props.allowedUnits && props.allowedUnits.length ? timeSteps.filter(t => props.allowedUnits.includes(t.id)) : timeSteps);

    // Champ composé (nombre + unité) : vidé, le nombre donne `null`, et l'unité choisie reste affichée.
    const { actualParts, update } = useCompositeValue<{ value: number, unit: TimeUnit }, { value: number | null, unit: TimeUnit }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ value: value?.value ?? null, unit: value?.unit ?? units.value[0].id }),
      toValue: (parts) => parts.value == null ? null : { value: parts.value, unit: parts.unit },
      emit: (value) => emit("update:modelValue", value)
    });

    return {
      actualParts,
      update,
      innerAttrs,
      rootAttrs,
      props,
      numberSlots,
      selectSlots,
      validateOn,
      messages,
      units
    };
  }
});
</script>
