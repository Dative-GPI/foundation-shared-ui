<template>
  <FSCol>
    <FSRow>
      <FSSelectField
        :hideHeader="true"
        :clearable="false"
        :items="years"
        :modelValue="leftYear"
        @update:modelValue="onChangeYear"
      />
      <FSRow
        align="center-right"
      >
        <FSButton
          :label="$tr('ui.common.today', 'Today')"
          @click="onClickToday"
        />
      </FSRow>
    </FSRow>
    <FSRow
      class="fs-calendar-twin"
      align="top-center"
      :style="style"
    >
      <FSCol
        align="top-center"
        width="hug"
        :class="leftClasses"
        :style="style"
      >
        <FSRow
          class="fs-calendar-header"
          align="center-center"
        >
          <FSButton
            size="l"
            variant="icon"
            icon="mdi-chevron-left"
            :color="ColorEnum.Dark"
            @click="onClickPrevious"
          />
          <FSSpan
            class="fs-calendar-text"
            font="text-h3"
          >
            {{ leftText }}
          </FSSpan>
          <div />
        </FSRow>
        <div
          class="fs-calendar-divider"
          :style="style"
        />
        <v-locale-provider
          :locale="locale"
        >
          <v-date-picker-month
            :month="leftMonth"
            :year="leftYear"
            :multiple="true"
            :allowedDates="allowedDates"
            :modelValue="leftDates.map(epochToPicker)"
            @update:modelValue="onClickLeft"
            @update:month="null"
            @update:year="null"
          />
        </v-locale-provider>
      </FSCol>
      <FSCol
        align="top-center"
        width="hug"
        :class="rightClasses"
        :style="style"
      >
        <FSRow
          class="fs-calendar-header"
          align="center-center"
        >
          <div />
          <FSSpan
            class="fs-calendar-text"
            font="text-h3"
          >
            {{ rightText }}
          </FSSpan>
          <FSButton
            size="l"
            variant="icon"
            icon="mdi-chevron-right"
            :color="ColorEnum.Dark"
            @click="onClickNext"
          />
        </FSRow>
        <div
          class="fs-calendar-divider"
          :style="style"
        />
        <v-locale-provider
          :locale="locale"
        >
          <v-date-picker-month
            :month="rightMonth"
            :year="rightYear"
            :multiple="true"
            :allowedDates="allowedDates"
            :modelValue="rightDates.map(epochToPicker)"
            @update:modelValue="onClickRight"
            @update:month="null"
            @update:year="null"
          />
        </v-locale-provider>
      </FSCol>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, type PropType, ref, type StyleValue } from "vue";

import { useDateFormat, useAppLanguageCode } from "@dative-gpi/foundation-shared-services/composables";
import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useColors } from "@dative-gpi/foundation-shared-components/composables";
import { toVuetify } from "@dative-gpi/foundation-shared-components/utils/vuetify";

import FSSelectField from "./fields/FSSelectField.vue";
import FSButton from "./FSButton.vue";
import FSSpan from "./FSSpan.vue";
import FSCol from "./FSCol.vue";
import FSRow from "./FSRow.vue";

export default defineComponent({
  name: "FSCalendarTwin",
  components: {
    FSSelectField,
    FSButton,
    FSSpan,
    FSCol,
    FSRow
  },
  props: {
    modelValue: {
      type: Array as PropType<number[] | null>,
      required: false,
      default: null
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Dark
    },
    limit: {
      type: String as PropType<"none" | "past" | "future">,
      required: false,
      default: "none"
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { epochToPicker, epochToPickerHeader, pickerToEpoch, todayToEpoch } = useDateFormat();
    const { languageCode } = useAppLanguageCode();
    const { getColors } = useColors();
    
    const leftMonth = ref(new Date().getMonth());
    const leftYear = ref(new Date().getFullYear());

    const rightMonth = ref(new Date().getMonth());
    const rightYear = ref(new Date().getFullYear());

    // `[]` pour Intl et l'absence de locale pour Vuetify : la langue de la machine, tant qu'aucune n'est choisie.
    const locale = computed(() => toVuetify(languageCode.value));

    const colors = computed(() => getColors(props.color));
    const backgrounds = getColors(ColorEnum.Background);
    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const style = computed((): StyleValue => ({
      "--fs-calendar-background-color"       : backgrounds.base,
      "--fs-calendar-hover-background-color" : colors.value.light,
      "--fs-calendar-active-background-color": colors.value.base,
      "--fs-calendar-border-color"           : lights.dark,
      "--fs-calendar-hover-border-color"     : colors.value.base,
      "--fs-calendar-active-border-color"    : colors.value.base,
      "--fs-calendar-color"                  : darks.base,
      "--fs-calendar-hover-color"            : colors.value.base,
      "--fs-calendar-active-color"           : colors.value.light
    }));

    const leftDates = computed((): number[] => {
      if (!props.modelValue || !props.modelValue.length) {
        return [];
      }
      return props.modelValue.filter(value =>
        compare("during", "left", epochToPickerHeader(value)) || compare("before", "left", epochToPickerHeader(value))
      );
    });

    const rightDates = computed((): number[] => {
      if (!props.modelValue || !props.modelValue.length) {
        return [];
      }
      return props.modelValue.filter(value =>
        compare("during", "right", epochToPickerHeader(value)) || compare("after", "right", epochToPickerHeader(value))
      );
    });

    const leftText = computed(() => {
      const date = new Date(0);
      date.setMonth(leftMonth.value);
      date.setFullYear(leftYear.value);
      return new Intl.DateTimeFormat(languageCode.value ?? [], { month: "long", year: "numeric" }).format(date);
    });

    const rightText = computed(() => {
      const date = new Date(0);
      date.setMonth(rightMonth.value);
      date.setFullYear(rightYear.value);
      return new Intl.DateTimeFormat(languageCode.value ?? [], { month: "long", year: "numeric" }).format(date);
    });

    const leftClasses = computed((): string[] => {
      const classNames = ["fs-calendar-half", "fs-calendar-left"];
      if (props.modelValue && props.modelValue.length > 1) {
        const first = epochToPickerHeader(props.modelValue[0]);
        const last = epochToPickerHeader(props.modelValue[1]);
        if (compare("before", "left", first) && compare("after", "left", last)) {
          classNames.push("fs-calendar-full");
        }
        else if (compare("during", "left", first) && compare("during", "left", last)) {
          if (first.d !== last.d) {
            classNames.push("fs-calendar-part");
          }
        }
        else if (compare("during", "left", first)) {
          classNames.push("fs-calendar-start");
        }
        else if (compare("during", "left", last)) {
          classNames.push("fs-calendar-end");
        }
      }
      return classNames;
    });

    const rightClasses = computed((): string[] => {
      const classNames = ["fs-calendar-half", "fs-calendar-right"];
      if (props.modelValue && props.modelValue.length > 1) {
        const first = epochToPickerHeader(props.modelValue[0]);
        const last = epochToPickerHeader(props.modelValue[1]);
        if (compare("before", "right", first) && compare("after", "right", last)) {
          classNames.push("fs-calendar-full");
        }
        else if (compare("during", "right", first) && compare("during", "right", last)) {
          if (first.d !== last.d) {
            classNames.push("fs-calendar-part");
          }
        }
        else if (compare("during", "right", first)) {
          classNames.push("fs-calendar-start");
        }
        else if (compare("during", "right", last)) {
          classNames.push("fs-calendar-end");
        }
      }
      return classNames;
    });

    const years = computed((): any[] => {
      const years = [];
      switch (props.limit) {
        case "past":
          for (let i = 1900; i < new Date().getFullYear(); i++) {
            years.push({ label: i.toString(), id: i });
          }
          break;
        case "future":
          for (let i = new Date().getFullYear(); i < 2100; i++) {
            years.push({ label: i.toString(), id: i });
          }
          break;
        default:
          for (let i = 1900; i < 2100; i++) {
            years.push({ label: i.toString(), id: i });
          }
          break;
      }
      return years;
    });

    const compare = (operator: "before" | "during" | "after", side: "left" | "right", date: { d: number, m: number, y: number }): boolean => {
      switch (operator) {
        case "before":
          switch (side) {
            case "left":
              return leftYear.value > date.y || (leftYear.value === date.y && leftMonth.value > date.m);
            default:
              return rightYear.value > date.y || (rightYear.value === date.y && rightMonth.value > date.m);
          }
        case "during":
          switch (side) {
            case "left":
              return leftYear.value === date.y && leftMonth.value === date.m;
            default:
              return rightYear.value === date.y && rightMonth.value === date.m;
          }
        case "after":
          switch (side) {
            case "left":
              return leftYear.value < date.y || (leftYear.value === date.y && leftMonth.value < date.m);
            default:
              return rightYear.value < date.y || (rightYear.value === date.y && rightMonth.value < date.m);
          }
      }
    };

    const onClickPrevious = (): void => {
      if (leftMonth.value === 11) {
        leftMonth.value--;
        rightMonth.value = 11;
        rightYear.value--;
      }
      else if (leftMonth.value === 0) {
        leftYear.value--;
        leftMonth.value = 11;
        rightMonth.value--;
      }
      else {
        leftMonth.value--;
        rightMonth.value--;
      }
    };

    const onClickNext = (): void => {
      if (rightMonth.value === 11) {
        rightMonth.value = 0;
        rightYear.value++;
        leftMonth.value++;
      }
      else if (rightMonth.value === 0) {
        rightMonth.value++;
        leftMonth.value = 0;
        leftYear.value++;
      }
      else {
        rightMonth.value++;
        leftMonth.value++;
      }
    };

    const onClickLeft = (value: unknown): void => {
      const dates = value as Date[];

      // Click on the same date while only one date is selected on the left calendar
      if (dates.length === 0) {
        if (props.modelValue && props.modelValue.length > 0) {
          emit("update:modelValue", [props.modelValue[0], props.modelValue[0]]);
        }
        return;
      }
      
      const clicked = pickerToEpoch(dates[dates.length - 1]);
      if (props.modelValue && props.modelValue[0] === props.modelValue[1]) {
        emit("update:modelValue", [props.modelValue[0], clicked].sort());
      }
      else {
        emit("update:modelValue", [clicked, clicked]);
      }
    };

    const onClickRight = (value: unknown): void => {
      const dates = value as Date[];

      // Click on the same date while only one date is selected on the right calendar
      if (dates.length === 0) {
        if (props.modelValue && props.modelValue.length > 0) {
          emit("update:modelValue", [props.modelValue[props.modelValue.length - 1], props.modelValue[props.modelValue.length - 1]]);
        }
        return;
      }
      
      const clicked = pickerToEpoch(dates[dates.length - 1]);
      if (props.modelValue && props.modelValue[0] === props.modelValue[1]) {
        emit("update:modelValue", [props.modelValue[0], clicked].sort());
      }
      else {
        emit("update:modelValue", [clicked, clicked]);
      }
    };

    const onClickToday = (): void => {
      const today = new Date();
      leftMonth.value = today.getMonth();
      leftYear.value = today.getFullYear();

      if (leftMonth.value === 11) {
        rightMonth.value = 0;
        rightYear.value = leftYear.value + 1;
      }
      else {
        rightMonth.value = leftMonth.value + 1;
        rightYear.value = leftYear.value;
      }
      
      today.setHours(0, 0, 0, 0);
      emit("update:modelValue", [pickerToEpoch(today), pickerToEpoch(today)]);
    };

    const onChangeYear = (value: number): void => {
      if (rightYear.value !== leftYear.value) {
        leftYear.value = value;
        rightYear.value = value + 1;
      }
      else {
        leftYear.value = value;
        rightYear.value = value;
      }
    }

    const allowedDates = (value: unknown): boolean => {
      if (!(value instanceof Date)) {
        return false;
      }
      switch (props.limit) {
        case "past"  : return pickerToEpoch(value) <= todayToEpoch();
        case "future": return pickerToEpoch(value) >= todayToEpoch();
        default      : return true;
      }
    };

    onMounted((): void => {
      if (!props.modelValue || !props.modelValue.length) {
        leftMonth.value = new Date().getMonth();
        leftYear.value = new Date().getFullYear();
        if (leftMonth.value < 11) {
          rightMonth.value = leftMonth.value + 1;
          rightYear.value = leftYear.value;
        }
        else {
          rightMonth.value = 0;
          rightYear.value = leftYear.value + 1;
        }
      }
      else {
        leftMonth.value = epochToPickerHeader(props.modelValue[0]).m;
        leftYear.value = epochToPickerHeader(props.modelValue[0]).y;
        if (leftMonth.value < 11) {
          rightMonth.value = leftMonth.value + 1;
          rightYear.value = leftYear.value;
        }
        else {
          rightMonth.value = 0;
          rightYear.value = leftYear.value + 1;
        }
      }
    });

    return {
      ColorEnum,
      locale,
      style,
      leftClasses,
      leftText,
      leftMonth,
      leftYear,
      leftDates,
      rightClasses,
      rightText,
      rightMonth,
      rightYear,
      rightDates,
      years,
      epochToPicker,
      onClickPrevious,
      onClickNext,
      onClickLeft,
      onClickRight,
      onClickToday,
      onChangeYear,
      allowedDates
    };
  }
});
</script>