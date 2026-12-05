<template>
  <FSBaseField
    :description="props.description"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :label="props.label"
    :messages="messages"
  >
    <FSForm
      v-model="valid"
    >
      <FSRow
        :wrap="false"
      >
        <FSSelectDateSetting
          minWidth="180px"
          :lastPeriod="props.lastPeriod"
          :disabled="props.disabled"
          :variant="props.variant"
          :hideHeader="true"
          :modelValue="actualDateSetting"
          @update:modelValue="onDateSettingInput"
        />
        <FSNumberField
          minWidth="60px"
          v-if="pastSettings.includes(actualDateSetting)"
          :rules="[NumberRules.required(), NumberRules.min(0)]"
          :disabled="props.disabled"
          :hideHeader="true"
          :clearable="false"
          :modelValue="actualDateValue"
          @update:modelValue="onDateValueInput"
        />
        <template
          v-else-if="actualDateSetting === DateSetting.Expression"
        >
          <FSRow
            align="center-left"
            :wrap="false"
          >
            <FSIcon>
              mdi-clock-start
            </FSIcon>
            <FSTextField
              :rules="[TextRules.required(), DateRules.validateExpression(props.variant)]"
              :disabled="props.disabled"
              :hideHeader="true"
              :clearable="false"
              :modelValue="actualStartDate"
              @update:modelValue="onStartDateInput"
            />
          </FSRow>
          <FSRow
            align="center-left"
            :wrap="false"
          >
            <FSIcon>
              mdi-clock-end
            </FSIcon>
            <FSTextField
              :rules="[TextRules.required(), DateRules.validateExpression(props.variant)]"
              :disabled="props.disabled"
              :hideHeader="true"
              :clearable="false"
              :modelValue="actualEndDate"
              @update:modelValue="onEndDateInput"
            />
          </FSRow>
        </template>
        <template
          v-else-if="actualDateSetting === DateSetting.Pick"
        >
          <FSDateTimeRangeField
            :width="['350px', '310px']"
            :disabled="props.disabled"
            :hideHeader="true"
            :clearable="false"
            :modelValue="actualValue"
            @update:modelValue="onPickDates"
          />
          <FSDateTimeRangeDialog
            :dialog="dateTimeRangeDialog"
            @cancel="onCancelPickDates"
            @update:modelValue="onPickDates"
          />
        </template>
      </FSRow>
    </FSForm>
  </FSBaseField>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, type PropType, ref, watch } from "vue";
import _ from "lodash";

import { DateRules, NumberRules, TextRules } from "@dative-gpi/foundation-shared-components/models";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";
import { useRules } from "@dative-gpi/foundation-shared-components/composables";
import { DateSetting } from "@dative-gpi/foundation-shared-domain/enums";

import FSSelectDateSetting from "../selects/FSSelectDateSetting.vue";
import FSDateTimeRangeDialog from "./FSDateTimeRangeDialog.vue";
import FSDateTimeRangeField from "./FSDateTimeRangeField.vue";
import FSNumberField from "./FSNumberField.vue";
import FSBaseField from "./FSBaseField.vue";
import FSTextField from "./FSTextField.vue";
import FSForm from "../FSForm.vue";
import FSIcon from "../FSIcon.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSTermField",
  components: {
    FSDateTimeRangeDialog,
    FSDateTimeRangeField,
    FSSelectDateSetting,
    FSNumberField,
    FSBaseField,
    FSTextField,
    FSForm,
    FSIcon,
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
    startDate: {
      type: String,
      required: true
    },
    endDate: {
      type: String,
      required: true
    },
    variant : {
      type: String as PropType<"default" | "before-after">,
      required: false,
      default: "default"
    },
    hideHeader: {
      type: Boolean,
      required: false,
      default: false
    },
    lastPeriod: {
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
      type: Array as PropType<string[]>,
      required: false,
      default: null
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update", "update:startDate", "update:endDate"],
  setup(props, { emit }) {
    const { parseForPicker, epochToISO } = useDateFormat();
    const { getMessages } = useRules();

    const actualDateSetting = ref<DateSetting>(DateSetting.PastDays);
    const actualDateValue = ref<number>(1);
    const actualStartDate = ref<string>("now - 1d");
    const actualEndDate = ref<string>("now");
    const dateTimeRangeDialog = ref(false);

    const valid = ref<boolean>(false);

    const pastSettings = computed((): DateSetting[] => {
      return [
        DateSetting.PastHours, DateSetting.PastDays, DateSetting.PastWeeks, DateSetting.PastMonths, DateSetting.PastYears,
        DateSetting.MinutesBeforeAfter, DateSetting.HoursBeforeAfter, DateSetting.DaysBeforeAfter, DateSetting.WeeksBeforeAfter,
        DateSetting.MinutesBefore, DateSetting.HoursBefore, DateSetting.DaysBefore, DateSetting.WeeksBefore
      ];
    });

    const actualValue = computed(() => {
      const dates = [parseForPicker(actualStartDate.value), parseForPicker(actualEndDate.value)];
      if (dates.some(d => d == null)) {
        return null;
      }
      return dates as [number, number];
    })

    const messages = computed((): string[] => {
      return props.messages ??
        getMessages(props.startDate, props.rules).concat(getMessages(props.endDate, props.rules));
    });

    // `null` : champ effacé, ce que `clearable: false` exclut ; traité comme vide.
    const onStartDateInput = (value: string | null) => {
      debouncedStartDate(value ?? "");
    };

    const onStartDateChange = (value: string) => {
      actualStartDate.value = value;
      if (valid.value) {
        emit("update:startDate", value);
        emit("update", { startDate: actualStartDate.value, endDate: props.endDate });
      }
    };

    const debouncedStartDate = _.debounce(onStartDateChange, 1000);

    const onEndDateInput = (value: string | null) => {
      debouncedEndDate(value ?? "");
    };

    const onEndDateChange = (value: string) => {
      actualEndDate.value = value;
      if (valid.value) {
        emit("update:endDate", value);
        emit("update", { startDate: props.startDate, endDate: actualEndDate.value });
      }
    };

    const debouncedEndDate = _.debounce(onEndDateChange, 1000);

    const onDateSettingInput = (value: DateSetting) => {
      actualDateSetting.value = value;
      switch (value) {
        case DateSetting.None:
          return;
        case DateSetting.PastHours:
          actualStartDate.value = `now - ${actualDateValue.value}h`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastDays:
          actualStartDate.value = `now - ${actualDateValue.value}d`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastWeeks:
          actualStartDate.value = `now - ${actualDateValue.value}w`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastMonths:
          actualStartDate.value = `now - ${actualDateValue.value}M`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastYears:
          actualStartDate.value = `now - ${actualDateValue.value}y`;
          actualEndDate.value = "now";
          break;
        case DateSetting.CurrentHour:
          actualStartDate.value = "now/h";
          actualEndDate.value = "now";
          break;
        case DateSetting.CurrentDay:
          actualStartDate.value = "now/d";
          actualEndDate.value = "now";
          break;
        case DateSetting.CurrentWeek:
          actualStartDate.value = "now/w";
          actualEndDate.value = "now";
          break;
        case DateSetting.CurrentMonth:
          actualStartDate.value = "now/M";
          actualEndDate.value = "now";
          break;
        case DateSetting.CurrentYear:
          actualStartDate.value = "now/y";
          actualEndDate.value = "now";
          break;
        case DateSetting.LastDay:
          actualStartDate.value = "now - 1d/d";
          actualEndDate.value = "now/d";
          break;
        case DateSetting.LastWeek:
          actualStartDate.value = "now - 1w/w";
          actualEndDate.value = "now/w";
          break;
        case DateSetting.LastMonth:
          actualStartDate.value = "now - 1M/M";
          actualEndDate.value = "now/M";
          break;
        case DateSetting.LastYear:
          actualStartDate.value = "now - 1y/y";
          actualEndDate.value = "now/y";
          break;
        case DateSetting.SinceLastDay:
          actualStartDate.value = "now - 1d/d";
          actualEndDate.value = "now";
          break;
        case DateSetting.SinceLastWeek:
          actualStartDate.value = "now - 1w/w";
          actualEndDate.value = "now";
          break;
        case DateSetting.SinceLastMonth:
          actualStartDate.value = "now - 1M/M";
          actualEndDate.value = "now";
          break;
        case DateSetting.SinceLastYear:
          actualStartDate.value = "now - 1y/y";
          actualEndDate.value = "now";
          break;
        case DateSetting.LastPeriod:
          actualStartDate.value = "from - to + from";
          actualEndDate.value = "from";
          break;
        case DateSetting.MinutesBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}m`;
          actualEndDate.value = `alertend + ${actualDateValue.value}m`;
          break;
        case DateSetting.HoursBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}h`;
          actualEndDate.value = `alertend + ${actualDateValue.value}h`;
          break;
        case DateSetting.DaysBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}d`;
          actualEndDate.value = `alertend + ${actualDateValue.value}d`;
          break;
        case DateSetting.WeeksBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}w`;
          actualEndDate.value = `alertend + ${actualDateValue.value}w`;
          break;
        case DateSetting.MinutesBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}m`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.HoursBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}h`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.DaysBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}d`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.WeeksBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}w`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.Expression:
          if (props.variant === "before-after") {
            actualStartDate.value = `alertstart - ${actualDateValue.value}d`;
            actualEndDate.value = "alertend";
          }
          else {
            actualStartDate.value = `now - ${actualDateValue.value}d`;
            actualEndDate.value = "now";
          }
          break;
        case DateSetting.Pick:
          dateTimeRangeDialog.value = true;
          return;
      }
      emit("update:startDate", actualStartDate.value);
      emit("update:endDate", actualEndDate.value);
      emit("update", { startDate: actualStartDate.value, endDate: actualEndDate.value });
    };

    const onDateValueInput = (value: number | null) => {
      actualDateValue.value = value ? value : 1;

      switch (actualDateSetting.value) {
        case DateSetting.None:
          return;
        case DateSetting.PastHours:
          actualStartDate.value = `now - ${actualDateValue.value}h`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastDays:
          actualStartDate.value = `now - ${actualDateValue.value}d`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastWeeks:
          actualStartDate.value = `now - ${actualDateValue.value}w`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastMonths:
          actualStartDate.value = `now - ${actualDateValue.value}M`;
          actualEndDate.value = "now";
          break;
        case DateSetting.PastYears:
          actualStartDate.value = `now - ${actualDateValue.value}y`;
          actualEndDate.value = "now";
          break;
        case DateSetting.MinutesBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}m`;
          actualEndDate.value = `alertend + ${actualDateValue.value}m`;
          break;
        case DateSetting.HoursBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}h`;
          actualEndDate.value = `alertend + ${actualDateValue.value}h`;
          break;
        case DateSetting.DaysBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}d`;
          actualEndDate.value = `alertend + ${actualDateValue.value}d`;
          break;
        case DateSetting.WeeksBeforeAfter:
          actualStartDate.value = `alertstart - ${actualDateValue.value}w`;
          actualEndDate.value = `alertend + ${actualDateValue.value}w`;
          break;
        case DateSetting.MinutesBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}m`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.HoursBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}h`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.DaysBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}d`;
          actualEndDate.value = "alertend";
          break;
        case DateSetting.WeeksBefore:
          actualStartDate.value = `alertstart - ${actualDateValue.value}w`;
          actualEndDate.value = "alertend";
          break;
      }
      emit("update:startDate", actualStartDate.value);
      emit("update:endDate", actualEndDate.value);
      emit("update", { startDate: actualStartDate.value, endDate: actualEndDate.value });
    };

    const onPickDates = (value: number[]) => {
      dateTimeRangeDialog.value = false;

      if(value.length < 2) {
        return;
      }

      actualStartDate.value = epochToISO(value[0]);
      actualEndDate.value = epochToISO(value[1]);

      if (valid.value !== false) {
        if(props.startDate !== actualStartDate.value) {
          emit("update:startDate", actualStartDate.value);
        }
        if (props.endDate !== actualEndDate.value) {
          emit("update:endDate", actualEndDate.value);
        }
        emit("update", { startDate: actualStartDate.value, endDate: actualEndDate.value });
      }
    };

    const onCancelPickDates = () => {
      dateTimeRangeDialog.value = false;
      reset();
    };

    const reset = (): void => {
      actualStartDate.value = props.startDate;
      actualEndDate.value = props.endDate;

      if (props.variant === "before-after") {
        if (props.endDate === "alertend") {
          let match = /^alertstart-([\d]+)([mhdw])$/g.exec(props.startDate.replaceAll(" ", ""));
          if (match != null) {
            actualDateValue.value = parseInt(match[1]);
            switch (match[2]) {
              case "m": {
                actualDateSetting.value = DateSetting.MinutesBefore;
                return;
              }
              case "h": {
                actualDateSetting.value = DateSetting.HoursBefore;
                return;
              }
              case "d": {
                actualDateSetting.value = DateSetting.DaysBefore;
                return;
              }
              case "w": {
                actualDateSetting.value = DateSetting.WeeksBefore;
                return;
              }
              default: {
                actualDateSetting.value = DateSetting.Expression;
                actualDateValue.value = 1;
                return;
              }
            }
          }
        }
        
        if (
          /^alertstart-([\d]+)([mhdw])$/g.test(props.startDate.replaceAll(" ", "")) &&
          /^alertend\+([\d]+)([mhdw])$/g.test(props.endDate.replaceAll(" ", ""))
        ) {
          let startMatch = /^alertstart-([\d]+)([mhdw])$/g.exec(props.startDate.replaceAll(" ", ""));
          let endMatch = /^alertend\+([\d]+)([mhdw])$/g.exec(props.endDate.replaceAll(" ", ""));
          if (startMatch != null && endMatch != null && startMatch[1] === endMatch[1] && startMatch[2] === endMatch[2]) {
            actualDateValue.value = parseInt(startMatch[1]);
            switch(startMatch[2]) {
              case "m": {
                actualDateSetting.value = DateSetting.MinutesBeforeAfter;
                return;
              }
              case "h": {
                actualDateSetting.value = DateSetting.HoursBeforeAfter;
                return;
              }
              case "d": {
                actualDateSetting.value = DateSetting.DaysBeforeAfter;
                return;
              }
              case "w": {
                actualDateSetting.value = DateSetting.WeeksBeforeAfter;
                return;
              }
              default: {
                actualDateSetting.value = DateSetting.Expression;
                actualDateValue.value = 1;
                return;
              }
            }
          }
        }

        actualDateSetting.value = DateSetting.Expression;
        actualDateValue.value = 1;
        return;
      }

      if (props.lastPeriod && props.endDate === "from" && props.startDate === "from - to + from") {
        actualDateSetting.value = DateSetting.LastPeriod;
        return;
      }
      if (props.endDate === "now/d" && props.startDate === "now - 1d/d") {
        actualDateSetting.value = DateSetting.LastDay;
        return;
      }
      if (props.endDate === "now/w" && props.startDate === "now - 1w/w") {
        actualDateSetting.value = DateSetting.LastWeek;
        return;
      }
      if (props.endDate === "now/M" && props.startDate === "now - 1M/M") {
        actualDateSetting.value = DateSetting.LastMonth;
        return;
      }
      if (props.endDate === "now/y" && props.startDate === "now - 1y/y") {
        actualDateSetting.value = DateSetting.LastYear;
        return;
      }

      if (props.endDate === "now") {
        let match = /^now-1([dwMy])\/([dwMy])$/g.exec(props.startDate.replaceAll(" ", ""));
        if (match != null) {
          actualDateValue.value = 1;
          switch (match[1]) {
            case "d": {
              actualDateSetting.value = DateSetting.SinceLastDay;
              return;
            }
            case "w": {
              actualDateSetting.value = DateSetting.SinceLastWeek;
              return;
            }
            case "M": {
              actualDateSetting.value = DateSetting.SinceLastMonth;
              return;
            }
            case "y": {
              actualDateSetting.value = DateSetting.SinceLastYear;
              return;
            }
            default: {
              actualDateSetting.value = DateSetting.Expression;
              return;
            }
          }
        }
        match = /^now-([\d]+)([hdwMy])$/g.exec(props.startDate.replaceAll(" ", ""));
        if (match != null) {
          actualDateValue.value = parseInt(match[1]);
          switch (match[2]) {
            case "h": {
              actualDateSetting.value = DateSetting.PastHours;
              return;
            }
            case "d": {
              actualDateSetting.value = DateSetting.PastDays;
              return;
            }
            case "w": {
              actualDateSetting.value = DateSetting.PastWeeks;
              return;
            }
            case "M": {
              actualDateSetting.value = DateSetting.PastMonths;
              return;
            }
            case "y": {
              actualDateSetting.value = DateSetting.PastYears;
              return;
            }
            default: {
              actualDateSetting.value = DateSetting.Expression;
              actualDateValue.value = 1;
              return;
            }
          }
        }

        match = /^now\/([hdwMy])$/g.exec(props.startDate.replaceAll(" ", ""));
        if (match != null) {
          actualDateValue.value = 1;
          switch (match[1]) {
            case "h": {
              actualDateSetting.value = DateSetting.CurrentHour;
              return;
            }
            case "d": {
              actualDateSetting.value = DateSetting.CurrentDay;
              return;
            }
            case "w": {
              actualDateSetting.value = DateSetting.CurrentWeek;
              return;
            }
            case "M": {
              actualDateSetting.value = DateSetting.CurrentMonth;
              return;
            }
            case "y": {
              actualDateSetting.value = DateSetting.CurrentYear;
              return;
            }
            default: {
              actualDateSetting.value = DateSetting.Expression;
              return;
            }
          }
        }
      }

      if (props.endDate && parseForPicker(props.endDate) != null && props.startDate && parseForPicker(props.startDate) != null) {
        actualDateSetting.value = DateSetting.Pick;
        actualDateValue.value = 1;
        return;
      }

      actualDateSetting.value = DateSetting.Expression;
      actualDateValue.value = 1;
    };

    // This watcher is called once even if both value are set at the same time
    watch([() => props.startDate, () => props.endDate], () => {
      // Having one of those different from the inner value means something up the chain is updating
      if (props.startDate !== actualStartDate.value || props.endDate !== actualEndDate.value) {
        reset();
      }
    });

    onMounted((): void => {
      reset();
    });

    return {
      props,
      dateTimeRangeDialog,
      actualDateSetting,
      actualDateValue,
      actualStartDate,
      actualEndDate,
      actualValue,
      pastSettings,
      DateSetting,
      NumberRules,
      DateRules,
      TextRules,
      messages,
      valid,
      onDateSettingInput,
      onDateValueInput,
      onStartDateInput,
      onEndDateInput,
      onCancelPickDates,
      parseForPicker,
      onPickDates
    };
  }
});
</script>