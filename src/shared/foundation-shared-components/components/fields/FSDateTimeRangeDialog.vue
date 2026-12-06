<template>
  <FSDialogForm
    ref="dialogFormRef"
    :title="props.label"
    :submitButtonLabel="$tr('ui.common.validate', 'Validate')"
    :submitButtonColor="props.color"
    :modelValue="props.dialog"
    :disabled="!canSave || validForm === false"
    @update:modelValue="$emit('cancel')"
    @click:submitButton="onSubmit"
    @update:isValidForm="validForm = $event"
  >
    <template
      #body
    >
      <FSBaseField
        :rules="rangeRules"
        :validationValue="actualValue"
      >
        <FSCol>
          <FSCalendarTwin
            :color="props.color"
            v-model="actualParts.range"
          />
          <FSRow>
            <FSCol>
              <FSClock
                :color="props.color"
                :date="leftDate"
                v-model="actualParts.timeLeft"
              />
            </FSCol>
            <FSCol>
              <FSClock
                :color="props.color"
                :date="rightDate"
                v-model="actualParts.timeRight"
              />
            </FSCol>
          </FSRow>
        </FSCol>
      </FSBaseField>
    </template>
  </FSDialogForm>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useConfirmEdit } from "@dative-gpi/foundation-shared-components/composables";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

import FSDialogForm from "../FSDialogForm.vue";
import FSBaseField from "./FSBaseField.vue";
import FSCalendarTwin from "../FSCalendarTwin.vue";
import FSClock from "../FSClock.vue";
import FSCol from "../FSCol.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSDateTimeRangeDialog",
  components: {
    FSBaseField,
    FSDialogForm,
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
    rules: {
      type: Array as PropType<any[]>,
      required: false,
      default: () => []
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

    const dialogFormRef = ref<InstanceType<typeof FSDialogForm> | null>(null);
    // Après une soumission refusée, « Validate » reste désactivé tant que la saisie n'est pas valide.
    const validForm = ref<boolean | null>(null);

    // FSClock donne des heures et minutes sans fuseau : l'heure d'un instant est celle du fuseau de l'utilisateur.
    const timeOf = (epoch: number): number => Math.floor((epoch + getUserOffset(epoch)) % (24 * 60 * 60 * 1000));

    // Modification confirmée : la période et ses heures se choisissent dans le dialog sur une copie, reprise de la valeur à chaque
    // ouverture ; le parent ne reçoit rien avant « Validate », désactivé tant que le début n'est pas avant la fin, et qui soumet
    // le formulaire du dialog.
    const { actualParts, actualValue, canSave, edit, save } = useConfirmEdit<number[], { range: number[] | null, timeLeft: number, timeRight: number }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => {
        if (value == null || value.length < 2) {
          return { range: null, timeLeft: 0, timeRight: 0 };
        }
        const timeLeft = timeOf(value[0]);
        const timeRight = timeOf(value[1]);
        return { range: [value[0] - timeLeft, value[1] - timeRight], timeLeft, timeRight };
      },
      toValue: (parts) => {
        if (parts.range == null || parts.range.length < 2) {
          return null;
        }
        const range = [parts.range[0] + parts.timeLeft, parts.range[1] + parts.timeRight];
        return range[0] < range[1] ? range : null;
      },
      emit: (value) => emit("update:modelValue", value)
    });

    // Les règles du champ portent sur chacune des dates de la période.
    const rangeRules = computed(() => props.rules.map((rule) => (range: number[] | null) =>
      (range ?? []).map((date) => rule(date)).find((result) => result !== true) ?? true));

    const leftDate = computed((): number | null => actualParts.value.range?.[0] ?? null);

    const rightDate = computed((): number | null => actualParts.value.range?.[1] ?? null);

    const onSubmit = (): void => {
      save();
    };

    watch(() => props.dialog, (open) => {
      if (open) {
        edit();
        dialogFormRef.value?.resetFormValidation();
        validForm.value = null;
      }
    });

    return {
      props,
      leftDate,
      rightDate,
      actualParts,
      actualValue,
      rangeRules,
      canSave,
      dialogFormRef,
      validForm,
      ColorEnum,
      onSubmit
    };
  }
});
</script>