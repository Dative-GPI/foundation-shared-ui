<template>
  <FSTextField
    class="fs-number-field"
    minWidth="80px"
    :modelValue="actualParts.text"
    @update:modelValue="update({ text: $event })"
    v-bind="textFieldProps"
    v-on="textFieldListeners"
  >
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
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { omitEmits, omitProps, pickProps, relayEmits } from "@dative-gpi/foundation-shared-components/utils";
import { useCompositeValue } from "@dative-gpi/foundation-shared-components/composables";

import { textFieldEmitsDefinition, textFieldPropsDefinition } from "./textFieldDefinition";

import FSTextField from "./FSTextField.vue";

// Transmises à FSTextField ; la valeur, un nombre ici, est convertie.
// Le nombre écrit au début d'un texte (« 1,5 », « 1 000 », « -2 ») ; `null` s'il n'y en a pas.
const toNumber = (text: string | null): number | null => {
  const match = /[-]?([0-9 ]*[,.]?)?[0-9]*/.exec(text ?? "");
  const value = match == null ? NaN : parseFloat(match[0].replace(",", ".").replace(" ", ""));
  return isNaN(value) ? null : value;
};

const textFieldForwardedProps = omitProps(textFieldPropsDefinition, ["modelValue"]);
const textFieldForwardedEmits = omitEmits(textFieldEmitsDefinition, ["update:modelValue"]);

export default defineComponent({
  name: "FSNumberField",
  components: {
    FSTextField
  },
  props: {
    ...textFieldForwardedProps,
    modelValue: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    }
  },
  emits: {
    ...textFieldForwardedEmits,
    "update:modelValue": (value: number | null) => value === null || typeof value === "number"
  },
  setup(props, { emit }) {
    const textFieldProps = computed(() => pickProps(props, textFieldForwardedProps));
    const textFieldListeners = relayEmits(emit, textFieldForwardedEmits);

    // Champ composé, d'une partie : le texte saisi, qui peut ne pas encore être un nombre (« 45. », « - ») ou en être
    // une autre écriture (« 1,5 »). Il reste tel quel tant que le parent renvoie la valeur émise ; vide ou sans nombre,
    // il donne `null`.
    const { actualParts, update } = useCompositeValue<number, { text: string | null }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ text: value?.toString() ?? null }),
      toValue: (parts) => toNumber(parts.text),
      emit: (value) => emit("update:modelValue", value)
    });

    return {
      props,
      textFieldProps,
      actualParts,
      update,
      textFieldListeners,
    };
  }
});
</script>