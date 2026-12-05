<template>
  <FSTextField
    class="fs-search-field"
    :placeholder="placeholder"
    :modelValue="props.modelValue"
    prependInnerIcon="mdi-magnify"
    minWidth="200px"
    @update:modelValue="$emit('update:modelValue', $event)"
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

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { omitProps, pickProps } from "@dative-gpi/foundation-shared-components/utils";

import { textFieldProps } from "./textFieldProps";

import FSTextField from "./FSTextField.vue";

// Transmises à FSTextField.
const forwardedProps = omitProps(textFieldProps, ["modelValue"]);

export default defineComponent({
  name: "FSSearchField",
  components: {
    FSTextField
  },
  props: {
    ...textFieldProps,
    placeholder: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    }
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { $tr } = useTranslationsProvider();

    const textFieldBindings = computed(() => pickProps(props, forwardedProps));

    const placeholder = computed(() => {
      return props.placeholder ?? $tr("search-field.placeholder", "Search...");
    });

    return {
      props,
      textFieldBindings,
      placeholder,
    };
  }
});
</script>