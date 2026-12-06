<template>
  <FSBaseField
    :description="props.description"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :label="props.label"
    :messages="messages"
  >
    <FSForm>
      <FSRow
        :wrap="false"
      >
        <FSSelectDateSetting
          minWidth="180px"
          :lastPeriod="props.lastPeriod"
          :disabled="props.disabled"
          :variant="props.variant"
          :hideHeader="true"
          :modelValue="actualParts.dateSetting"
          @update:modelValue="onDateSettingInput"
        />
        <FSNumberField
          minWidth="60px"
          v-if="countedSettings.includes(actualParts.dateSetting)"
          :rules="[NumberRules.required(), NumberRules.min(0)]"
          :disabled="props.disabled"
          :hideHeader="true"
          :clearable="false"
          :modelValue="actualParts.dateValue"
          @update:modelValue="update({ dateValue: $event }, false)"
        />
        <template
          v-else-if="actualParts.dateSetting === DateSetting.Expression"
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
              :modelValue="actualParts.startDate"
              @update:modelValue="update({ startDate: $event }, true)"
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
              :modelValue="actualParts.endDate"
              @update:modelValue="update({ endDate: $event }, true)"
            />
          </FSRow>
        </template>
        <FSDateTimeRangeField
          v-else-if="actualParts.dateSetting === DateSetting.Pick"
          :width="['350px', '310px']"
          :disabled="props.disabled"
          :hideHeader="true"
          :clearable="false"
          :modelValue="pickedDates"
          @update:modelValue="onPickDates"
        />
      </FSRow>
      <FSDateTimeRangeDialog
        :dialog="dateTimeRangeDialog"
        @cancel="dateTimeRangeDialog = false"
        @update:modelValue="onPickDates"
      />
    </FSForm>
  </FSBaseField>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref } from "vue";

import { DateRules, NumberRules, TextRules } from "@dative-gpi/foundation-shared-components/models";
import { useCompositeValue, useRules } from "@dative-gpi/foundation-shared-components/composables";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";
import { validateExpression } from "@dative-gpi/foundation-shared-domain/tools";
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

interface Term {
  startDate: string;
  endDate: string;
}

type Variant = "default" | "before-after";

interface TermParts {
  dateSetting: DateSetting | null;
  // Le nombre des réglages « x jours », « x heures avant »…
  dateValue: number | null;
  // Les expressions saisies (réglage « Expression ») ou les dates choisies (réglage « Choisir des dates »).
  startDate: string | null;
  endDate: string | null;
}

const FIXED_TERMS: Partial<Record<DateSetting, Term>> = {
  [DateSetting.CurrentHour]: { startDate: "now/h", endDate: "now" },
  [DateSetting.CurrentDay]: { startDate: "now/d", endDate: "now" },
  [DateSetting.CurrentWeek]: { startDate: "now/w", endDate: "now" },
  [DateSetting.CurrentMonth]: { startDate: "now/M", endDate: "now" },
  [DateSetting.CurrentYear]: { startDate: "now/y", endDate: "now" },
  [DateSetting.LastDay]: { startDate: "now - 1d/d", endDate: "now/d" },
  [DateSetting.LastWeek]: { startDate: "now - 1w/w", endDate: "now/w" },
  [DateSetting.LastMonth]: { startDate: "now - 1M/M", endDate: "now/M" },
  [DateSetting.LastYear]: { startDate: "now - 1y/y", endDate: "now/y" },
  [DateSetting.SinceLastDay]: { startDate: "now - 1d/d", endDate: "now" },
  [DateSetting.SinceLastWeek]: { startDate: "now - 1w/w", endDate: "now" },
  [DateSetting.SinceLastMonth]: { startDate: "now - 1M/M", endDate: "now" },
  [DateSetting.SinceLastYear]: { startDate: "now - 1y/y", endDate: "now" },
  [DateSetting.LastPeriod]: { startDate: "from - to + from", endDate: "from" }
};

const COUNTED_TERMS: Partial<Record<DateSetting, (count: number) => Term>> = {
  [DateSetting.PastHours]: (count) => ({ startDate: `now - ${count}h`, endDate: "now" }),
  [DateSetting.PastDays]: (count) => ({ startDate: `now - ${count}d`, endDate: "now" }),
  [DateSetting.PastWeeks]: (count) => ({ startDate: `now - ${count}w`, endDate: "now" }),
  [DateSetting.PastMonths]: (count) => ({ startDate: `now - ${count}M`, endDate: "now" }),
  [DateSetting.PastYears]: (count) => ({ startDate: `now - ${count}y`, endDate: "now" }),
  [DateSetting.MinutesBeforeAfter]: (count) => ({ startDate: `alertstart - ${count}m`, endDate: `alertend + ${count}m` }),
  [DateSetting.HoursBeforeAfter]: (count) => ({ startDate: `alertstart - ${count}h`, endDate: `alertend + ${count}h` }),
  [DateSetting.DaysBeforeAfter]: (count) => ({ startDate: `alertstart - ${count}d`, endDate: `alertend + ${count}d` }),
  [DateSetting.WeeksBeforeAfter]: (count) => ({ startDate: `alertstart - ${count}w`, endDate: `alertend + ${count}w` }),
  [DateSetting.MinutesBefore]: (count) => ({ startDate: `alertstart - ${count}m`, endDate: "alertend" }),
  [DateSetting.HoursBefore]: (count) => ({ startDate: `alertstart - ${count}h`, endDate: "alertend" }),
  [DateSetting.DaysBefore]: (count) => ({ startDate: `alertstart - ${count}d`, endDate: "alertend" }),
  [DateSetting.WeeksBefore]: (count) => ({ startDate: `alertstart - ${count}w`, endDate: "alertend" })
};

const PAST: Record<string, DateSetting> = {
  h: DateSetting.PastHours, d: DateSetting.PastDays, w: DateSetting.PastWeeks, M: DateSetting.PastMonths, y: DateSetting.PastYears
};
const CURRENT: Record<string, DateSetting> = {
  h: DateSetting.CurrentHour, d: DateSetting.CurrentDay, w: DateSetting.CurrentWeek, M: DateSetting.CurrentMonth, y: DateSetting.CurrentYear
};
const LAST: Record<string, DateSetting> = {
  d: DateSetting.LastDay, w: DateSetting.LastWeek, M: DateSetting.LastMonth, y: DateSetting.LastYear
};
const SINCE_LAST: Record<string, DateSetting> = {
  d: DateSetting.SinceLastDay, w: DateSetting.SinceLastWeek, M: DateSetting.SinceLastMonth, y: DateSetting.SinceLastYear
};
const BEFORE: Record<string, DateSetting> = {
  m: DateSetting.MinutesBefore, h: DateSetting.HoursBefore, d: DateSetting.DaysBefore, w: DateSetting.WeeksBefore
};
const BEFORE_AFTER: Record<string, DateSetting> = {
  m: DateSetting.MinutesBeforeAfter, h: DateSetting.HoursBeforeAfter, d: DateSetting.DaysBeforeAfter, w: DateSetting.WeeksBeforeAfter
};

// Le réglage qui écrit cette période ; « Expression » si aucun ne l'écrit.
const settingOf = (term: Term, variant: Variant, lastPeriod: boolean, isDate: (value: string) => boolean): Pick<TermParts, "dateSetting" | "dateValue"> => {
  const start = term.startDate.replaceAll(" ", "");
  const end = term.endDate.replaceAll(" ", "");
  const expression = { dateSetting: DateSetting.Expression, dateValue: 1 };
  if (variant === "before-after") {
    const before = /^alertstart-(\d+)([mhdw])$/.exec(start);
    if (before != null && end === "alertend") {
      return { dateSetting: BEFORE[before[2]], dateValue: parseInt(before[1]) };
    }
    const after = /^alertend\+(\d+)([mhdw])$/.exec(end);
    if (before != null && after != null && before[1] === after[1] && before[2] === after[2]) {
      return { dateSetting: BEFORE_AFTER[before[2]], dateValue: parseInt(before[1]) };
    }
    return expression;
  }
  if (lastPeriod && start === "from-to+from" && end === "from") {
    return { dateSetting: DateSetting.LastPeriod, dateValue: 1 };
  }
  const last = /^now-1([dwMy])\/\1$/.exec(start);
  if (last != null && end === `now/${last[1]}`) {
    return { dateSetting: LAST[last[1]], dateValue: 1 };
  }
  if (end === "now") {
    if (last != null) {
      return { dateSetting: SINCE_LAST[last[1]], dateValue: 1 };
    }
    const past = /^now-(\d+)([hdwMy])$/.exec(start);
    if (past != null) {
      return { dateSetting: PAST[past[2]], dateValue: parseInt(past[1]) };
    }
    const current = /^now\/([hdwMy])$/.exec(start);
    if (current != null) {
      return { dateSetting: CURRENT[current[1]], dateValue: 1 };
    }
  }
  if (isDate(term.startDate) && isDate(term.endDate)) {
    return { dateSetting: DateSetting.Pick, dateValue: 1 };
  }
  return expression;
};

// La période d'un réglage, `null` si une partie requise manque (nombre vide ou négatif, expression vide ou invalide).
const termOf = (parts: TermParts, variant: Variant): Term | null => {
  if (parts.dateSetting == null) {
    return null;
  }
  switch (parts.dateSetting) {
    case DateSetting.Expression:
      return parts.startDate && parts.endDate && validateExpression(parts.startDate, variant) && validateExpression(parts.endDate, variant)
        ? { startDate: parts.startDate, endDate: parts.endDate }
        : null;
    case DateSetting.Pick:
      return parts.startDate && parts.endDate ? { startDate: parts.startDate, endDate: parts.endDate } : null;
  }
  const fixed = FIXED_TERMS[parts.dateSetting];
  if (fixed != null) {
    return fixed;
  }
  const counted = COUNTED_TERMS[parts.dateSetting];
  return counted == null || parts.dateValue == null || parts.dateValue < 0 ? null : counted(parts.dateValue);
};

// Une expression en cours de frappe n'est lue qu'une seconde après la dernière touche.
const TYPING_DELAY = 1000;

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
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    endDate: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    variant : {
      type: String as PropType<Variant>,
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
  emits: {
    "update:startDate": (value: string | null) => value === null || typeof value === "string",
    "update:endDate": (value: string | null) => value === null || typeof value === "string",
    "update": (value: { startDate: string | null, endDate: string | null }) => value != null
  },
  setup(props, { emit }) {
    const { parseForPicker, epochToISO } = useDateFormat();
    const { getMessages } = useRules();

    const dateTimeRangeDialog = ref(false);

    // Champ composé (réglage + nombre, ou les deux expressions, ou les deux dates choisies) : une partie vidée ou
    // invalide donne une période absente, `null` pour les deux dates ; les autres parties restent affichées.
    // `typing` : expression en cours de frappe, lue après un délai.
    const { actualParts, update } = useCompositeValue<Term, TermParts, boolean>({
      modelValue: () => props.startDate == null || props.endDate == null
        ? null
        : { startDate: props.startDate, endDate: props.endDate },
      fromValue: (value) => value == null
        ? { dateSetting: null, dateValue: null, startDate: null, endDate: null }
        : {
          ...settingOf(value, props.variant, props.lastPeriod, (date) => parseForPicker(date) != null),
          startDate: value.startDate,
          endDate: value.endDate
        },
      toValue: async (parts, typing) => {
        if (typing) {
          await new Promise((resolve) => setTimeout(resolve, TYPING_DELAY));
        }
        return termOf(parts, props.variant);
      },
      emit: (value) => {
        emit("update:startDate", value?.startDate ?? null);
        emit("update:endDate", value?.endDate ?? null);
        emit("update", { startDate: value?.startDate ?? null, endDate: value?.endDate ?? null });
      }
    });

    const countedSettings = computed((): (DateSetting | null)[] => Object.keys(COUNTED_TERMS).map(Number));

    const pickedDates = computed((): number[] | null => {
      const dates = [actualParts.value.startDate, actualParts.value.endDate].map(d => d == null ? null : parseForPicker(d));
      return dates.some(d => d == null) ? null : dates as number[];
    });

    const messages = computed((): string[] => {
      return props.messages ??
        getMessages(props.startDate, props.rules).concat(getMessages(props.endDate, props.rules));
    });

    // « Choisir des dates » ouvre le dialog : le réglage ne change qu'une fois les dates choisies.
    // « Expression » part de l'expression du nombre affiché, à compléter.
    const onDateSettingInput = (value: DateSetting): void => {
      switch (value) {
        case DateSetting.Pick:
          dateTimeRangeDialog.value = true;
          return;
        case DateSetting.Expression: {
          const count = actualParts.value.dateValue ?? 1;
          update({
            dateSetting: value,
            ...(props.variant === "before-after"
              ? { startDate: `alertstart - ${count}d`, endDate: "alertend" }
              : { startDate: `now - ${count}d`, endDate: "now" })
          }, false);
          return;
        }
        default:
          update({ dateSetting: value }, false);
      }
    };

    const onPickDates = (value: number[] | null): void => {
      dateTimeRangeDialog.value = false;
      update({
        dateSetting: DateSetting.Pick,
        startDate: value?.length === 2 ? epochToISO(value[0]) : null,
        endDate: value?.length === 2 ? epochToISO(value[1]) : null
      }, false);
    };

    return {
      props,
      dateTimeRangeDialog,
      actualParts,
      countedSettings,
      pickedDates,
      DateSetting,
      NumberRules,
      DateRules,
      TextRules,
      messages,
      onDateSettingInput,
      onPickDates,
      update
    };
  }
});
</script>
