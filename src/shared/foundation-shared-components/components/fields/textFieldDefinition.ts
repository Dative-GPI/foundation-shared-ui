import type { PropType } from "vue";

// Props et événements de FSTextField, repris par les composants qui l'enveloppent (FSNumberField, FSPasswordField…) :
// voir `omitProps` / `pickProps` / `relayEmits` (utils/props.ts). Une seule définition, donc mêmes types et mêmes
// défauts partout.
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
    type: Array as PropType<string[] | null>,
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

// Chaque validateur vérifie l'argument de l'événement : un argument invalide déclenche un avertissement de Vue.
// `click`, `keydown`, `keypress` et `click:appendInner` sont ceux du champ Vuetify, relayés tels quels (les
// modificateurs du parent, `@keydown.enter`, `@keypress.enter.stop`, s'appliquent donc toujours).
export const textFieldEmitsDefinition = {
  "update:modelValue": (value: string | null) => value === null || typeof value === "string",
  "click": (event: MouseEvent) => event instanceof MouseEvent,
  "keydown": (event: KeyboardEvent) => event instanceof KeyboardEvent,
  "keypress": (event: KeyboardEvent) => event instanceof KeyboardEvent,
  "click:appendInner": (event: MouseEvent) => event instanceof MouseEvent
};
