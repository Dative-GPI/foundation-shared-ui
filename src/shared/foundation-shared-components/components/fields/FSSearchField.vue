<template>
  <FSTextField
    class="fs-search-field"
    :placeholder="placeholder"
    :modelValue="props.modelValue"
    prependInnerIcon="mdi-magnify"
    minWidth="200px"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="textFieldProps"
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

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { omitProps, pickProps } from "@dative-gpi/foundation-shared-components/utils";

import { textFieldPropsDefinition } from "./textFieldPropsDefinition";

import FSTextField from "./FSTextField.vue";

// Transmises à FSTextField.
const textFieldForwardedProps = omitProps(textFieldPropsDefinition, ["modelValue"]);

export default defineComponent({
  name: "FSSearchField",
  components: {
    FSTextField
  },
  props: {
    ...textFieldPropsDefinition,
    placeholder: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    }
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { $tr } = useTranslationsProvider();

    const textFieldProps = computed(() => pickProps(props, textFieldForwardedProps));

    const placeholder = computed(() => {
      return props.placeholder ?? $tr("search-field.placeholder", "Search...");
    });

    return {
      props,
      textFieldProps,
      placeholder,
    };
  }
});
</script>