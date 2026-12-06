<template>
  <FSDialogSubmit
    :title="props.label"
    :submitButtonColor="props.color"
    :modelValue="props.dialog"
    :disabled="!canSave || validForm === false"
    @update:modelValue="$emit('cancel')"
    @click:submitButton="onSubmit"
  >
    <template
      #body
    >
      <FSForm
        ref="formRef"
        v-model="validForm"
      >
        <FSBaseField
          :label="props.label"
          :required="props.required"
          :maxWidth="null"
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
      </FSForm>
    </template>
  </FSDialogSubmit>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useConfirmEdit } from "@dative-gpi/foundation-shared-components/composables";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

import FSDialogSubmit from "../FSDialogSubmit.vue";
import FSForm from "../FSForm.vue";
import FSBaseField from "./FSBaseField.vue";
import FSCalendarTwin from "../FSCalendarTwin.vue";
import FSClock from "../FSClock.vue";
import FSCol from "../FSCol.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSDateTimeRangeDialog",
  components: {
    FSBaseField,
    FSDialogSubmit,
    FSForm,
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
    dialog: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue", "cancel"],
  setup(props, { emit }) {
    const { getUserOffset } = useAppTimeZone();

    const formRef = ref<InstanceType<typeof FSForm> | null>(null);
    // `null` avant la première vérification. Après une soumission refusée (`false`), le message s'affiche et « Validate » reste
    // désactivé tant que la saisie n'est pas valide.
    const validForm = ref<boolean | null>(null);

    // FSClock donne des heures et minutes sans fuseau : l'heure d'un instant est celle du fuseau de l'utilisateur.
    const timeOf = (epoch: number): number => Math.floor((epoch + getUserOffset(epoch)) % (24 * 60 * 60 * 1000));

    // Modification confirmée : la période et ses heures se choisissent dans le dialog sur une copie, reprise de la valeur à chaque
    // ouverture ; le parent ne reçoit rien avant « Validate », désactivé tant que le début n'est pas avant la fin, et qui vérifie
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

    // Les règles du champ portent sur chacune des dates de la période ; sans période, sur la valeur vide (`required`).
    const rangeRules = computed(() => props.rules.map((rule) => (range: unknown) => Array.isArray(range)
      ? range.map((date) => rule(date)).find((result) => result !== true) ?? true
      : rule(range)));

    const leftDate = computed((): number | null => actualParts.value.range?.[0] ?? null);

    const rightDate = computed((): number | null => actualParts.value.range?.[1] ?? null);

    const onSubmit = async (): Promise<void> => {
      const result = await formRef.value?.validate();
      if (result?.valid) {
        save();
      }
    };

    watch(() => props.dialog, (open) => {
      if (open) {
        edit();
        formRef.value?.resetValidation();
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
      formRef,
      validForm,
      ColorEnum,
      onSubmit
    };
  }
});
</script>