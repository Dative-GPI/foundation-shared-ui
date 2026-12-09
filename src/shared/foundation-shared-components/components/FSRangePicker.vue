<template>
  <FSBaseField
    :description="props.description"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :label="props.label"
    :maxWidth="props.maxWidth"
  >
    <FSRow
      align="bottom-center"
      gap="32px"
    >
      <FSTermField
        width="430px"
        :label="$tr('ui.instant-picker.analyze-period', 'Analyze Period')"
        :startDate="props.startDate"
        :endDate="props.endDate"
        :disabled="props.disabled"
        @update:startDate="$emit('update:startDate', $event)"
        @update:endDate="$emit('update:endDate', $event)"
      />
      <FSRow
        v-if="bounds"
        padding="0 0 2px 0"
        align="center-center"
      >
        <FSCol>
          <FSRangeSlider
            minWidth='min(300px, 90vw)'
            :disabled="props.disabled"
            :color="ColorEnum.Light"
            :thumbColor="ColorEnum.Primary"
            :trackFillColor="ColorEnum.Primary"
            :trackSize="8"
            thumb-label="always"
            :step="props.stepTime"
            :min="bounds.start"
            :max="bounds.end"
            :hideHeader="true"
            :maxWidth="null"
            :ticks="ticks"
            showTicks="always"
            :modelValue="props.modelValue"
            @update:modelValue="$emit('update:modelValue', $event)"
          >
            <template
              #thumb-label="{ modelValue }"
            >
              <FSSpan
                font="text-overline"
              >
                {{ epochToMonthShortTimeFormat(modelValue) }}
              </FSSpan>
            </template>
            <template
              #tick-label="{ tick }"
            >
              <FSRow>
                <FSText
                  :color="lightColors.dark"
                  font="text-overline"
                >
                  {{ tickPrecision === TimePrecision.Hours ? epochToShortTimeOnlyFormat(tick.value) : epochToDayMonthShortOnly(tick.value) }}
                </FSText>
              </FSRow>
            </template>
          </FSRangeSlider>
        </FSCol>
        <FSPlayButtons
          v-if="props.playable"
          :disabled="props.disabled"
          :modelValue="playing"
          @click:backward="onClickBackward"
          @click:forward="onClickForward"
          @update:modelValue="onPlayingChange"
        />
      </FSRow>
    </FSRow>
  </FSBaseField>
</template>

<script lang="ts">
import { computed, defineComponent, onUnmounted, ref, watch, type PropType } from "vue";

import { useBreakpoints, useColors } from "@dative-gpi/foundation-shared-components/composables";
import { useDateFormat, useDateExpression } from "@dative-gpi/foundation-shared-services/composables";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { computeTicks, TimePrecision } from "@dative-gpi/foundation-shared-components/utils";

import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSPlayButtons from "@dative-gpi/foundation-shared-components/components/FSPlayButtons.vue";
import FSRangeSlider from "@dative-gpi/foundation-shared-components/components/FSRangeSlider.vue";
import FSBaseField from "@dative-gpi/foundation-shared-components/components/fields/FSBaseField.vue";
import FSTermField from "@dative-gpi/foundation-shared-components/components/fields/FSTermField.vue";

export default defineComponent({
  name: "FSRangePicker",
  components: {
    FSCol,
    FSRow,
    FSSpan,
    FSText,
    FSTermField,
    FSBaseField,
    FSRangeSlider,
    FSPlayButtons,
  },
  props: {
    label: {
      type: String,
      required: false,
    },
    mode: {
      type: String as () => "single" | "range",
      required: false,
      default: "single"
    },
    modelValue: {
      type: Object as () => [number, number],
      required: true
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
    description: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    hideHeader: {
      type: Boolean,
      required: false,
      default: false
    },
    required: {
      type: Boolean,
      required: false,
      default: false
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    playable: {
      type: Boolean,
      required: false,
      default: true
    },
    stepTime: {
      type: Number,
      required: false,
      default: 60000
    },
    playingStepDuration: {
      type: Number,
      required: false,
      default: 50
    },
    maxWidth: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    }
  },
  emits: ["update:modelValue", "update:startDate", "update:endDate"],
  setup(props, { emit, expose }) {
    const { epochToShortTimeOnlyFormat, epochToShortDateFormat, epochToDayMonthShortOnly, epochToISO, epochToMonthShortTimeFormat } = useDateFormat();
    const { convert : convertTermToEpoch } = useDateExpression();
    const { isMobileSized, isExtraSmall } = useBreakpoints();
    const { getColors } = useColors();

    const lightColors = getColors(ColorEnum.Light);
    const playing = ref(false);
    const playingInterval = ref();
    // Les bornes du curseur ; `null` sans période (période vidée dans le champ), le curseur est alors masqué.
    const boundsOf = (): { start: number, end: number } | null => props.startDate == null || props.endDate == null
      ? null
      : { start: convertTermToEpoch(props.startDate), end: convertTermToEpoch(props.endDate) };
    const bounds = ref(boundsOf());

    const tickCount = computed(() => {
      if (isExtraSmall.value) { return 3; }
      if (isMobileSized.value) { return 4; }
      return 5;
    });

    const tickPrecision = computed(() => {
      const rangeDuration = bounds.value == null ? 0 : bounds.value.end - bounds.value.start;
      if (rangeDuration <= 86400000 * tickCount.value) { return TimePrecision.Hours; }
      if (rangeDuration <= 2592000000 * tickCount.value) { return TimePrecision.Days; }
      return TimePrecision.Months;
    });

    // Génération des ticks via la fonction utilitaire
    const ticks = computed(() => bounds.value == null ? [] : computeTicks({
      start: bounds.value.start,
      end: bounds.value.end,
      tickCount: tickCount.value,
      precision: tickPrecision.value
    }));

    const refresh = () => {
      bounds.value = boundsOf();
    };

    const onPlayingChange = (value: boolean) => {
      playing.value = value;
    };

    const onClickBackward = () => {
      const modelValueDuration = props.modelValue[1] - props.modelValue[0];
      if (bounds.value != null) {
        emit("update:modelValue", [bounds.value.start, bounds.value.start + modelValueDuration]);
      }
    };

    const onClickForward = () => {
      const modelValueDuration = props.modelValue[1] - props.modelValue[0];
      if (bounds.value != null) {
        emit("update:modelValue", [bounds.value.end - modelValueDuration, bounds.value.end]);
      }
    };

    watch([() => props.startDate, () => props.endDate, () => props.modelValue], () => {
      // Sans période, rien où ramener la plage.
      if (bounds.value != null && (props.modelValue[0] < bounds.value.start || props.modelValue[1] > bounds.value.end)) {
        emit("update:modelValue", [bounds.value.start, bounds.value.end]);
      }
    }, { immediate: true });

    watch([() => props.startDate, () => props.endDate], () => {
      refresh();
    }, { immediate: true });

    watch(playing, (value) => {
      clearInterval(playingInterval.value);
      if (!value) {
        return;
      }

      playingInterval.value = setInterval(() => {
        if (bounds.value != null && props.modelValue[0] + props.stepTime <= bounds.value.end && props.modelValue[1] + props.stepTime <= bounds.value.end) {
          emit("update:modelValue", [props.modelValue[0] + props.stepTime, props.modelValue[1] + props.stepTime]);
        } else {
          playing.value = false;
        }
      }, props.playingStepDuration);
    });

    onUnmounted(() => {
      clearInterval(playingInterval.value);
    });

    expose({
      refresh,
    });

    return {
      props,
      ticks,
      playing,
      ColorEnum,
      lightColors,
      bounds,
      TimePrecision,
      tickPrecision,
      epochToISO,
      onPlayingChange,
      onClickForward,
      onClickBackward,
      epochToShortDateFormat,
      epochToShortTimeOnlyFormat,
      epochToDayMonthShortOnly,
      epochToMonthShortTimeFormat
    };
  },
});
</script>