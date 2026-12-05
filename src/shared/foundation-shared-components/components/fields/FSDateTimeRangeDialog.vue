<template>
  <FSDialogSubmit
    :title="props.label"
    :submitButtonColor="props.color"
    :modelValue="props.dialog"
    :disabled="!valid"
    @update:modelValue="$emit('cancel')"
    @click:submitButton="onSubmit"
  >
    <template
      #body
    >
      <FSCol>
        <FSCalendarTwin
          :color="props.color"
          v-model="actualDateRange"
        />
        <FSRow>
          <FSCol>
            <FSClock
              :color="props.color"
              :date="leftDate"
              v-model="actualTimeLeft"
            />
          </FSCol>
          <FSCol>
            <FSClock
              :color="props.color"
              :date="rightDate"
              v-model="actualTimeRight"
            />
          </FSCol>
        </FSRow>
      </FSCol>
    </template>
  </FSDialogSubmit>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

import FSDialogSubmit from "../FSDialogSubmit.vue";
import FSCalendarTwin from "../FSCalendarTwin.vue";
import FSClock from "../FSClock.vue";
import FSCol from "../FSCol.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSDateTimeRangeDialog",
  components: {
    FSDialogSubmit,
    FSCalendarTwin,
    FSClock,
    FSCol,
    FSRow
  },
  props: {
    label: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    modelValue: {
      type: Array as PropType<number[] | null>,
      required: false,
      default: () => null
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Primary
    },
    dialog: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue", "cancel"],
  setup(props, { emit }) {
    const { getUserOffset } = useAppTimeZone();

    const actualDateRange = ref<number[] | null>(null);
    const actualTimeRight = ref(0);
    const actualTimeLeft = ref(0);

    const leftDate = computed((): number | null => {
      if (actualDateRange.value && Array.isArray(actualDateRange.value) && actualDateRange.value.length) {
        return actualDateRange.value[0];
      }
      return null;
    });

    const rightDate= computed((): number | null => {
      if (actualDateRange.value && Array.isArray(actualDateRange.value) && actualDateRange.value.length > 1) {
        return actualDateRange.value[1];
      }
      return null;
    });

    const valid = computed((): boolean => {
      return !!actualDateRange.value && Array.isArray(actualDateRange.value) && actualDateRange.value.length > 1 &&
        actualDateRange.value[0] + actualTimeLeft.value < actualDateRange.value[1] + actualTimeRight.value;
    });

    const reset = (): void => {
      if (props.modelValue && Array.isArray(props.modelValue)) {
        // FSClock just gives two numbers without consideration for the time zone
        // We must adjust the time to the user's time zone
        switch (props.modelValue.length) {
          case 0: {
            break;
          }
          case 1: {
            actualTimeLeft.value = Math.floor((props.modelValue[0] + getUserOffset(props.modelValue[0])) % (24 * 60 * 60 * 1000));
            actualDateRange.value = [props.modelValue[0] - actualTimeLeft.value];
            break;
          }
          default: {
            actualTimeLeft.value = Math.floor((props.modelValue[0] + getUserOffset(props.modelValue[0])) % (24 * 60 * 60 * 1000));
            actualTimeRight.value = Math.floor((props.modelValue[1] + getUserOffset(props.modelValue[1])) % (24 * 60 * 60 * 1000));
            actualDateRange.value = [props.modelValue[0] - actualTimeLeft.value, props.modelValue[1] - actualTimeRight.value];
            break;
          }
        }
      }
      else {
        actualDateRange.value = null;
        actualTimeLeft.value = 0;
        actualTimeRight.value = 0;
      }
    };

    watch(() => props.modelValue, () => {
      reset();
    }, { immediate: true });

    const onSubmit = (): void => {
      if (valid.value) {
        emit("update:modelValue", [actualDateRange.value![0] + actualTimeLeft.value, actualDateRange.value![1] + actualTimeRight.value]);
        return;
      }
    };

    return {
      props,
      valid,
      leftDate,
      actualTimeLeft,
      rightDate,
      actualTimeRight,
      actualDateRange,
      ColorEnum,
      onSubmit
    };
  }
});
</script>