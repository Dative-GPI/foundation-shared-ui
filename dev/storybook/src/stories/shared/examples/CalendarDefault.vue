<template>
  <FSCol
    gap="20px"
  >
    <FSSimpleCalendarHeader
      v-model:month="month"
      v-model:year="year"
      width="500px"
    />
    <FSSimpleCalendar
      v-model:month="month"
      v-model:year="year"
    >
      <template
        #day="{ date, isToday, isPast, isFutur, isNextMonth, isPreviousMonth, isCurrentMonth }"
      >
        <FSCard
          height="100px"
          width="100%"
          :disabled="isPast"
          padding="8px"
          :variant="!isCurrentMonth ? 'full' : 'standard'"
          :color="isDisabled(date) ? ColorEnum.Error : ColorEnum.Light"
          @click="toggleDate(date)"
        >
          <FSCard
            v-if="isToday"
            :color="ColorEnum.Primary"
            padding="0 4px"
            variant="full"
          >
            {{ date.getDate() }}
          </FSCard>
          <template
            v-else
          >
            {{ date.getDate() }}
          </template>
        </FSCard>
      </template>
    </FSSimpleCalendar>
    {{ disabledDates }}
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { isSameDay } from "date-fns";

export default defineComponent({
  name: "CalendarDefault",
  setup() {
    const disabledDates = ref<Date[]>([]);
    const isDisabled = (date: Date) => {
      return disabledDates.value.some((d) => isSameDay(d, date));
    }
    const toggleDate = (date: Date) => {
      if (isDisabled(date)) {
        disabledDates.value = disabledDates.value.filter((d) => !isSameDay(d, date));
      } else {
        disabledDates.value = [...disabledDates.value, date];
      }
    }
    const month = ref(new Date().getMonth() + 1);
    const year = ref(new Date().getFullYear());

    return {
      ColorEnum,
      disabledDates,
      isDisabled,
      month,
      toggleDate,
      year
    };
  }
});
</script>
