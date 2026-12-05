<template>
  <FSTextField
    class="fs-number-field"
    minWidth="80px"
    :modelValue="props.modelValue?.toString()"
    @update:modelValue="onUpdate"
    v-bind="textFieldBindings"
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

import { omitProps, pickProps } from "@dative-gpi/foundation-shared-components/utils";

import { textFieldProps } from "./textFieldProps";

import FSTextField from "./FSTextField.vue";

// Transmises à FSTextField ; la valeur, un nombre ici, est convertie.
const forwardedProps = omitProps(textFieldProps, ["modelValue"]);

export default defineComponent({
  name: "FSNumberField",
  components: {
    FSTextField
  },
  props: {
    ...forwardedProps,
    modelValue: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const textFieldBindings = computed(() => pickProps(props, forwardedProps));

    const onUpdate = (value: string | null | undefined) => {
      if (value === "-") {
        return;
      }
      if(value === null || value === undefined) {
        emit("update:modelValue", null);
        return;
      }
      const match = /[-]?([0-9 ]*[,.]?)?[0-9]*/.exec(value);
      if (match != null && !isNaN(parseFloat(match[0].replace(",", ".").replace(" ", "")))) {
        emit("update:modelValue", parseFloat(match[0].replace(",", ".").replace(" ", "")));
        return;
      }
      emit("update:modelValue", 0);
    };

    return {
      props,
      textFieldBindings,
      onUpdate
    };
  }
});
</script>