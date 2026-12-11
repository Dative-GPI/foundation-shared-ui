<template>
  <FSRadioGroup
    :values="availableConfigurations"
    :disabled="props.disabled"
    v-model="selectedConfiguration"
  >
    <template
      #label="{ item, font }"
    >
      <FSRow
        v-if="item.value === 'custom'"
        align="center-left"
      >
        <FSSpan
          :font="font"
        >
          {{ $tr("ui.common.every-year", "Every year") }}
        </FSSpan>
        <FSSelectMonths
          :disabled="props.disabled"
          :useAllMonths="false"
          :hideHeader="true"
          :modelValue="actualParts.month"
          @update:modelValue="update({ month: $event })"
        />
        <FSNumberField
          :disabled="props.disabled"
          :hideHeader="true"
          :clearable="false"
          :modelValue="actualParts.day"
          @update:modelValue="update({ day: $event })"
        />
        <FSSpan
          :font="font"
        >
          {{ $tr("ui.common.at", "at") }}
        </FSSpan>
        <FSClock
          :disabled="props.disabled"
          :color="ColorEnum.Light"
          :hideHeader="true"
          :slider="false"
          :modelValue="actualParts.time"
          @update:modelValue="update({ time: $event })"
        />
      </FSRow>
    </template>
  </FSRadioGroup>
</template>

<script lang="ts">
import { ref, defineComponent, type PropType } from "vue";

import { useCompositeValue } from "@dative-gpi/foundation-shared-components/composables";
import { getCronMinutesHours, getCronTime } from "@dative-gpi/foundation-shared-components/tools";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSSelectMonths from "../../selects/FSSelectMonths.vue";
import FSRadioGroup from "../../FSRadioGroup.vue";
import FSNumberField from "../FSNumberField.vue";
import FSClock from "../../FSClock.vue";
import FSSpan from "../../FSSpan.vue";
import FSRow from "../../FSRow.vue";

export default defineComponent({
  name: "FSPeriodicYearlyField",
  components: {
    FSSelectMonths,
    FSNumberField,
    FSRadioGroup,
    FSClock,
    FSSpan,
    FSRow
  },
  props: {
    // `null` : pas de périodicité, le nombre est vide.
    modelValue: {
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
    const availableConfigurations = [
      { value: "custom", item: { value: "custom" } }
    ];

    // Champ composé (mois + jour + heure) : vidé, le jour donne `null` (pas de périodicité), et le mois et l'heure
    // choisis restent affichés.
    const { actualParts, update } = useCompositeValue<string[], { day: number | null, month: number, time: number }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => {
        const day = parseInt(value?.[2] ?? "");
        const month = parseInt(value?.[3] ?? "");
        return { day: isNaN(day) ? null : day, month: isNaN(month) ? 0 : month, time: getCronTime(value) };
      },
      toValue: (parts) => parts.day == null ? null : [...getCronMinutesHours(parts.time), `${parts.day}`, `${parts.month}`, "*"],
      emit: (value) => emit("update:modelValue", value)
    });

    const selectedConfiguration = ref("custom");

    return {
      props,
      availableConfigurations,
      selectedConfiguration,
      actualParts,
      ColorEnum,
      update
    };
  }
});
</script>