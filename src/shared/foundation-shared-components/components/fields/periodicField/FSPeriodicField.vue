<template>
  <FSRow
    gap="12px"
    :wrap="false"
  >
    <FSRadioGroup
      :values="availablePeriods"
      :disabled="props.disabled"
      :modelValue="actualParts.period"
      @update:modelValue="onSelectPeriod"
    />
    <FSRow
      align="center-left"
      height="fill"
      gap="12px"
      :wrap="false"
    >
      <FSDivider
        :vertical="true"
      />
      <FSPeriodicDailyField
        v-if="actualParts.period === CronPeriod.Daily"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="update({ cron: $event?.join(' ') ?? null })"
      />
      <FSPeriodicWeeklyField
        v-else-if="actualParts.period === CronPeriod.Weekly && cronParts"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="update({ cron: $event?.join(' ') ?? null })"
      />
      <FSPeriodicMonthlyField
        v-else-if="actualParts.period === CronPeriod.Monthly && cronParts"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="update({ cron: $event?.join(' ') ?? null })"
      />
      <FSPeriodicYearlyField
        v-else-if="actualParts.period === CronPeriod.Yearly"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="update({ cron: $event?.join(' ') ?? null })"
      />
    </FSRow>
  </FSRow>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { CronPeriod } from "@dative-gpi/foundation-shared-domain/enums";
import { availablePeriods, getCronPeriod } from "@dative-gpi/foundation-shared-components/tools";
import { useCompositeValue } from "@dative-gpi/foundation-shared-components/composables";

import FSPeriodicMonthlyField from "./FSPeriodicMonthlyField.vue";
import FSPeriodicWeeklyField from "./FSPeriodicWeeklyField.vue";
import FSPeriodicYearlyField from "./FSPeriodicYearlyField.vue";
import FSPeriodicDailyField from "./FSPeriodicDailyField.vue";
import FSRadioGroup from "../../FSRadioGroup.vue";
import FSDivider from "../../FSDivider.vue";
import FSRow from "../../FSRow.vue";


export default defineComponent({
  name: "FSPeriodicField",
  components: {
    FSPeriodicMonthlyField,
    FSPeriodicWeeklyField,
    FSPeriodicYearlyField,
    FSPeriodicDailyField,
    FSRadioGroup,
    FSDivider,
    FSRow
  },
  props: {
    modelValue: {
      type: String as PropType<string | null>,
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
    // Champ composé (période + cron) : le cron vaut `null` quand un sous-champ est vidé (nombre de jours…), et la
    // période choisie reste affichée.
    const { actualParts, update } = useCompositeValue<string, { period: CronPeriod, cron: string | null }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ period: value == null ? CronPeriod.Daily : getCronPeriod(value).value, cron: value }),
      toValue: (parts) => parts.cron,
      emit: (value) => emit("update:modelValue", value)
    });

    const cronParts = computed((): string[] | null => actualParts.value.cron?.split(" ") ?? null);

    // Une autre période : son cron par défaut.
    const onSelectPeriod = (period: CronPeriod): void => {
      const selected = availablePeriods.find((item) => item.value === period);
      if (selected) {
        update({ period, cron: selected.item.default });
      }
    };

    return {
      props,
      actualParts,
      cronParts,
      availablePeriods,
      CronPeriod,
      onSelectPeriod,
      update
    };
  }
});
</script>