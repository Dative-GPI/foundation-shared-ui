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
          :modelValue="month"
          @update:modelValue="onUpdateMonth($event)"
        />
        <FSNumberField
          :disabled="props.disabled"
          :hideHeader="true"
          :clearable="false"
          :modelValue="day"
          @update:modelValue="onUpdateDay($event)"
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
          :modelValue="time"
          @update:modelValue="onUpdateHours($event)"
        />
      </FSRow>
    </template>
  </FSRadioGroup>
</template>

<script lang="ts">
import { ref, defineComponent, computed, type PropType } from "vue";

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

    const selectedConfiguration = ref("custom");

    const day = computed((): number | null => {
      const value = parseInt(props.modelValue?.[2] ?? "");
      return isNaN(value) ? null : value;
    });

    const month = computed((): number => {
      if (props.modelValue == null || isNaN(parseInt(props.modelValue[3]))) {
        return 0;
      }
      return parseInt(props.modelValue[3]);
    });

    const time = computed((): number => {
      if (props.modelValue == null || isNaN(parseInt(props.modelValue[0])) || isNaN(parseInt(props.modelValue[1]))) {
        return 0;
      }
      return ((parseInt(props.modelValue[0])) + (parseInt(props.modelValue[1]) * 60)) * 60 * 1000;
    });

    // Jour vidé (`null`) : pas de périodicité.
    const onUpdateDay = (value: number | null): void => {
      if (value == null) {
        emit("update:modelValue", null);
        return;
      }
      const hours = Math.floor(value / (60 * 60 * 1000));
      const minutes = Math.floor(value / (60 * 1000) % 60);
      emit("update:modelValue", [`${minutes}`, `${hours}`, `${value}`, `${month.value}`, "*"]);
    };

    const onUpdateHours = (value: number): void => {
      const hours = Math.floor(value / (60 * 60 * 1000));
      const minutes = Math.floor(value / (60 * 1000) % 60);
      emit("update:modelValue", day.value == null ? null : [`${minutes}`, `${hours}`, `${day.value}`, `${month.value}`, "*"]);
    };

    const onUpdateMonth = (value: number): void => {
      const hours = Math.floor(value / (60 * 60 * 1000));
      const minutes = Math.floor(value / (60 * 1000) % 60);
      emit("update:modelValue", day.value == null ? null : [`${minutes}`, `${hours}`, `${day.value}`, `${value}`, "*"]);
    };

    return {
      props,
      availableConfigurations,
      selectedConfiguration,
      ColorEnum,
      month,
      time,
      day,
      onUpdateHours,
      onUpdateMonth,
      onUpdateDay
    };
  }
});
</script>