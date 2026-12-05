import type { PropType } from "vue";

// Props de FSTextField, reprises par les composants qui l'enveloppent (FSNumberField, FSPasswordField…) : voir
// `omitProps` / `pickProps` (utils/props.ts). Une seule définition, donc mêmes types et mêmes défauts partout.
export const textFieldPropsDefinition = {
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
  type: {
    type: String as PropType<"text" | "password" | "number">,
    required: false,
    default: "text"
  },
  modelValue: {
    type: String as PropType<string | null>,
    required: false,
    default: null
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
  messages: {
    type: Array as PropType<string[]>,
    required: false,
    default: null
  },
  clearable: {
    type: Boolean,
    required: false,
    default: true
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false
  }
};
