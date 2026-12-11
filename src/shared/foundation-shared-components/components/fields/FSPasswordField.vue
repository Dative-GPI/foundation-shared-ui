<template>
  <FSTextField
    :type="type"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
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
    <template
      #append-inner
    >
      <FSButton
        variant="icon"
        :disabled="props.disabled"
        :color="ColorEnum.Dark"
        :icon="icon"
        @click="onToggle"
      />
      <slot
        name="append-inner"
      />
    </template>
  </FSTextField>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type StyleValue } from "vue";

import { useColors } from "@dative-gpi/foundation-shared-components/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import { omitEmits, omitProps, pickProps, relayEmits } from "@dative-gpi/foundation-shared-components/utils";

import { textFieldEmitsDefinition, textFieldPropsDefinition } from "./textFieldDefinition";

import FSTextField from "./FSTextField.vue";
import FSButton from "../FSButton.vue";

// Transmises à FSTextField ; le type (masqué ou non) est piloté par le bouton œil.
const textFieldForwardedProps = omitProps(textFieldPropsDefinition, ["type", "modelValue"]);
const textFieldForwardedEmits = omitEmits(textFieldEmitsDefinition, ["update:modelValue"]);

export default defineComponent({
  name: "FSPasswordField",
  components: {
    FSTextField,
    FSButton
  },
  props: omitProps(textFieldPropsDefinition, ["type"]),
  emits: textFieldEmitsDefinition,
  setup(props, { emit }) {
    const { getColors } = useColors();

    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const stars = ref(true);

    const textFieldProps = computed(() => pickProps(props, textFieldForwardedProps));
    const textFieldListeners = relayEmits(emit, textFieldForwardedEmits);

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-password-field-cursor"   : "default",
          "--fs-password-field-color": lights.dark,
          "--fs-password-field-hover-color": lights.dark
        };
      }
      return {
        "--fs-password-field-cursor"   : "pointer",
        "--fs-password-field-color": darks.base,
        "--fs-password-field-hover-color": darks.dark
      };
    });

    const type = computed((): "password" | "text" => stars.value ? "password" : "text");

    const icon = computed((): string => stars.value ? "mdi-eye-off-outline" : "mdi-eye-outline");

    const onToggle = (): void => {
      if (props.disabled) {
        return;
      }
      stars.value = !stars.value;
    };

    return {
      props,
      ColorEnum,
      type,
      textFieldProps,
      textFieldListeners,
      icon,
      style,
      onToggle
    };
  }
});
</script>