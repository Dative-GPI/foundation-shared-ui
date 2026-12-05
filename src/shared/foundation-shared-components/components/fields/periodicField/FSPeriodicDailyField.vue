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
          {{ $tr('ui.common.every', 'Every') }}
        </FSSpan>
        <FSNumberField
          :disabled="props.disabled"
          :modelValue="actualParts.days"
          :hideHeader="true"
          :clearable="false"
          @update:modelValue="update({ days: $event })"
        />
        <FSSpan
          :font="font"
        >
          {{ $tr('periodic-field.daysat', 'day(s) at') }}
        </FSSpan>
        <FSClock
          :disabled="props.disabled"
          :color="ColorEnum.Light"
          :modelValue="actualParts.time"
          :hideHeader="true"
          :slider="false"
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

import FSRadioGroup from "../../FSRadioGroup.vue";
import FSNumberField from "../FSNumberField.vue";
import FSClock from "../../FSClock.vue";
import FSSpan from "../../FSSpan.vue";
import FSRow from "../../FSRow.vue";

export default defineComponent({
  name: "FSPeriodicDailyField",
  components: {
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

    // Champ composé (nombre de jours + heure) : vidé, le nombre de jours donne `null` (pas de périodicité), et
    // l'heure choisie reste affichée.
    const { actualParts, update } = useCompositeValue<string[], { days: number | null, time: number }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => {
        const days = parseInt((value?.[2] ?? "").replace("*/", ""));
        return { days: isNaN(days) ? null : days, time: getCronTime(value) };
      },
      toValue: (parts) => parts.days == null ? null : [...getCronMinutesHours(parts.time), `*/${parts.days}`, "*", "*"],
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