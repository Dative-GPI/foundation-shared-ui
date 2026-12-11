<template>
  <FSBaseField
    :label="props.label"
    :description="props.description"
    :hideHeader="props.hideHeader"
    :required="props.required"
    :disabled="props.disabled"
    :messages="messages"
    v-bind="rootAttrs($attrs)"
  >
    <template
      v-if="$slots.label"
      v-slot:label="slotData"
    >
      <slot
        name="label"
        v-bind="slotData"
      />
    </template>
    <template
      v-if="$slots.description"
      v-slot:label="slotData"
    >
      <slot
        name="description"
        v-bind="slotData"
      />
    </template>
    <v-text-field
      class="fs-text-field"
      variant="outlined"
      :style="style"
      :type="props.type"
      :persistentClear="true"
      :hideDetails="true"
      :disabled="props.disabled"
      :clearable="props.clearable && !props.disabled && !!props.modelValue"
      :rules="props.rules"
      :validateOn="validateOn"
      :modelValue="props.modelValue"
      @update:modelValue="$emit('update:modelValue', $event)"
      @click="$emit('click', $event)"
      @keydown="$emit('keydown', $event)"
      @keypress="$emit('keypress', $event)"
      @click:appendInner="$emit('click:appendInner', $event)"
      v-bind="innerAttrs($attrs)"
    >
      <template
        v-for="(_, name) in slots"
        v-slot:[name]="slotData"
      >
        <slot
          :name="name"
          v-bind="slotData"
        />
      </template>
      <template
        #clear
      >
        <slot
          name="clear"
        >
          <FSButton
            v-if="props.clearable && !props.disabled && !!props.modelValue"
            icon="mdi-close"
            variant="icon"
            :color="ColorEnum.Dark"
            @click="$emit('update:modelValue', null)"
          />
        </slot>
      </template>
    </v-text-field>
  </FSBaseField>
</template>

<script lang="ts">
import { computed, defineComponent, type StyleValue } from "vue";

import { useBreakpoints, useColors, useRules, useSlots } from "@dative-gpi/foundation-shared-components/composables";
import { innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import { textFieldEmitsDefinition, textFieldPropsDefinition } from "./textFieldDefinition";

import FSBaseField from "./FSBaseField.vue";
import FSButton from "../FSButton.vue";

export default defineComponent({
  name: "FSTextField",
  inheritAttrs: false,
  components: {
    FSBaseField,
    FSButton
  },
  props: textFieldPropsDefinition,
  emits: textFieldEmitsDefinition,
  setup(props) {
    const { fontStyles, isMobileSized } = useBreakpoints();
    const { validateOn, getMessages } = useRules();
    const { getColors } = useColors();
    const { slots } = useSlots();

    delete slots.label;
    delete slots.description;

    const errors = getColors(ColorEnum.Error);
    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-text-field-cursor"             : "default",
          "--fs-text-field-border-color"       : lights.base,
          "--fs-text-field-color"              : lights.dark,
          "--fs-text-field-active-border-color": lights.base,
          "--fs-base-field-input-height"       : isMobileSized.value ? "34px" : "38px",
          ...fontStyles.value
        };
      }
      return {
        "--fs-text-field-cursor"             : "text",
        "--fs-text-field-border-color"       : lights.dark,
        "--fs-text-field-color"              : darks.base,
        "--fs-text-field-active-border-color": darks.dark,
        "--fs-text-field-error-border-color" : errors.base,
        "--fs-base-field-input-height"       : isMobileSized.value ? "34px" : "38px",
        ...fontStyles.value
      };
    });

    const messages = computed((): string[] => props.messages ?? getMessages(props.modelValue, props.rules));

    return {
      innerAttrs,
      rootAttrs,
      props,
      validateOn,
      ColorEnum,
      messages,
      slots,
      style
    };
  }
});
</script>