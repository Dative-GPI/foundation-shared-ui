<template>
  <FSRow
    gap="12px"
    :wrap="false"
  >
    <FSRadioGroup
      :values="availablePeriods"
      :disabled="props.disabled"
      v-model="selectedPeriod"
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
        v-if="selectedPeriod === CronPeriod.Daily"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="onUpdateCronParts"
      />
      <FSPeriodicWeeklyField
        v-else-if="selectedPeriod === CronPeriod.Weekly && cronParts"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="onUpdateCronParts"
      />
      <FSPeriodicMonthlyField
        v-else-if="selectedPeriod === CronPeriod.Monthly && cronParts"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="onUpdateCronParts"
      />
      <FSPeriodicYearlyField
        v-else-if="selectedPeriod === CronPeriod.Yearly"
        :disabled="props.disabled"
        :modelValue="cronParts"
        @update:modelValue="onUpdateCronParts"
      />
    </FSRow>
  </FSRow>
</template>

<script lang="ts">
import { computed, ref, defineComponent, type PropType, watch } from "vue";

import { CronPeriod } from "@dative-gpi/foundation-shared-domain/enums";
import { availablePeriods, getCronPeriod } from "@dative-gpi/foundation-shared-components/tools";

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
    
    const selectedPeriod = ref(CronPeriod.Daily);

    // `null` : pas de périodicité (un sous-champ vidé, comme le nombre de jours).
    const cronParts = computed((): string[] | null => props.modelValue?.split(" ") ?? null);

    const onUpdateCronParts = (parts: string[] | null): void => {
      emit("update:modelValue", parts?.join(" ") ?? null);
    };

    watch(() => selectedPeriod.value, () => {
      if (props.modelValue != null && getCronPeriod(props.modelValue).value === selectedPeriod.value) {
        return;
      }
      const period = availablePeriods.find((item) => item.value === selectedPeriod.value);
      if (!period) {
        return;
      }
      emit("update:modelValue", period.item.default);
    });

    watch(() => props.modelValue, () => {
      if (props.modelValue != null) {
        selectedPeriod.value = getCronPeriod(props.modelValue).value;
      }
    }, { immediate: true });

    return {
      props,
      cronParts,
      onUpdateCronParts,
      availablePeriods,
      selectedPeriod,
      CronPeriod
    };
  }
});
</script>