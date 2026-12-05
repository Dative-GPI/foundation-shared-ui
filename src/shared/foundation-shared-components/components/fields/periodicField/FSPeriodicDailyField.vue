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
          :modelValue="days"
          :hideHeader="true"
          :clearable="false"
          @update:modelValue="onUpdateDays($event)"
        />
        <FSSpan
          :font="font"
        >
          {{ $tr('periodic-field.daysat', 'day(s) at') }}
        </FSSpan>
        <FSClock
          :disabled="props.disabled"
          :color="ColorEnum.Light"
          :modelValue="time"
          :hideHeader="true"
          :slider="false"
          @update:modelValue="onUpdateHours($event)"
        />
      </FSRow>
    </template>
  </FSRadioGroup>
</template>

<script lang="ts">
import { ref, defineComponent, computed, type PropType } from "vue";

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

    const selectedConfiguration = ref("custom");

    const days = computed((): number | null => {
      const value = parseInt((props.modelValue?.[2] ?? "").replace("*/", ""));
      return isNaN(value) ? null : value;
    });

    const time = computed((): number => {
      if (props.modelValue == null || isNaN(parseInt(props.modelValue[0])) || isNaN(parseInt(props.modelValue[1]))) {
        return 0;
      }
      return ((parseInt(props.modelValue[0])) + (parseInt(props.modelValue[1]) * 60)) * 60 * 1000;
    });

    // Nombre de jours vidé (`null`) : pas de périodicité.
    const onUpdateDays = (value: number | null): void => {
      if (value == null) {
        emit("update:modelValue", null);
        return;
      }
      const hours = Math.floor(value / (60 * 60 * 1000));
      const minutes = Math.floor(value / (60 * 1000) % 60);
      emit("update:modelValue", [`${minutes}`, `${hours}`, `*/${value}`, "*", "*"]);
    };

    const onUpdateHours = (value: number): void => {
      const hours = Math.floor(value / (60 * 60 * 1000));
      const minutes = Math.floor(value / (60 * 1000) % 60);
      emit("update:modelValue", days.value == null ? null : [`${minutes}`, `${hours}`, `*/${days.value}`, "*", "*"]);
    };

    return {
      props,
      availableConfigurations,
      selectedConfiguration,
      ColorEnum,
      days,
      time,
      onUpdateHours,
      onUpdateDays
    };
  }
});
</script>