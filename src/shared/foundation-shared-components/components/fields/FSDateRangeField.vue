<template>
  <FSTextField
    class="fs-date-field"
    :label="props.label"
    :description="props.description"
    :color="props.color"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :readonly="true"
    :rules="rangeRules"
    :messages="messages"
    :validateOn="validateOn"
    :validationValue="props.modelValue"
    :modelValue="toShortDateFormat"
    @click="onClick"
    @update:modelValue="onClear"
    v-bind="$attrs"
  >
    <template
      #prepend-inner
    >
      <slot
        name="prepend-inner"
      >
        <FSButton
          variant="icon"
          icon="mdi-calendar"
          :disabled="props.disabled"
          :color="ColorEnum.Dark"
        />
      </slot>
    </template>
    <template
      v-for="(_, name) in $slots"
      v-slot:[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData"
      />
    </template>
  </FSTextField>
  <FSDialogSubmit
    :title="props.label"
    :submitButtonColor="props.color"
    :disabled="!canSave || validForm === false"
    @click:submitButton="onSubmit"
    v-model="dialog"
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
          <FSCalendarTwin
            :color="props.color"
            v-model="actualParts.range"
          />
        </FSBaseField>
      </FSForm>
    </template>
  </FSDialogSubmit>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";
import { useRules, useConfirmEdit } from "@dative-gpi/foundation-shared-components/composables";

import FSDialogSubmit from "../FSDialogSubmit.vue";
import FSForm from "../FSForm.vue";
import FSCalendarTwin from "../FSCalendarTwin.vue";
import FSBaseField from "./FSBaseField.vue";
import FSTextField from "./FSTextField.vue";
import FSButton from "../FSButton.vue";

export default defineComponent({
  name: "FSDateRangeField",
  components: {
    FSBaseField,
    FSDialogSubmit,
    FSForm,
    FSCalendarTwin,
    FSTextField,
    FSButton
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
    modelValue: {
      type: Array as PropType<number[] | null>,
      required: false,
      default: null
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Primary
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
    rules: {
      type: Array as PropType<any[]>,
      required: false,
      default: () => []
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { validateOn, getMessages } = useRules();
    const { epochToShortDateFormat } = useDateFormat();

    const formRef = ref<InstanceType<typeof FSForm> | null>(null);
    // `null` avant la première vérification. Après une soumission refusée (`false`), le message s'affiche et « Validate » reste
    // désactivé tant que la saisie n'est pas valide.
    const validForm = ref<boolean | null>(null);
    const dialog = ref(false);

    // Modification confirmée : la période se choisit dans le dialog sur une copie, reprise de la valeur à chaque ouverture ; le
    // parent ne reçoit rien avant « Validate », qui vérifie le formulaire du dialog.
    const { actualParts, actualValue, canSave, edit, save } = useConfirmEdit<number[], { range: number[] | null }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ range: value }),
      toValue: (parts) => parts.range,
      emit: (value) => emit("update:modelValue", value)
    });

    const toShortDateFormat = computed((): string => {
      if (!props.modelValue || !Array.isArray(props.modelValue) || !props.modelValue.length) {
        return "";
      }
      return props.modelValue.map((epoch) => epochToShortDateFormat(epoch)).join(" - ");
    });

    // Les règles du champ portent sur chacune des dates de la période ; sans période, sur la valeur vide (`required`).
    const rangeRules = computed(() => props.rules.map((rule) => (range: unknown) => Array.isArray(range)
      ? range.map((date) => rule(date)).find((result) => result !== true) ?? true
      : rule(range)));

    const messages = computed((): string[] => getMessages(props.modelValue, rangeRules.value));

    const onClick = (): void => {
      if (!props.disabled) {
        dialog.value = true;
      }
    };

    const onClear = (): void => {
      emit("update:modelValue", null);
    };

    const onSubmit = async (): Promise<void> => {
      const result = await formRef.value?.validate();
      if (result?.valid && save()) {
        dialog.value = false;
      }
    };

    watch(dialog, (open) => {
      if (open) {
        edit();
        formRef.value?.resetValidation();
        validForm.value = null;
      }
    });

    return {
      props,
      toShortDateFormat,
      actualParts,
      actualValue,
      rangeRules,
      canSave,
      formRef,
      validForm,
      validateOn,
      ColorEnum,
      messages,
      dialog,
      onClick,
      onClear,
      onSubmit
    };
  }
});
</script>