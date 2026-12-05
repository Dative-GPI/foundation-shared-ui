import type { Ref} from "vue";
import { computed, inject, ref } from "vue";

// Les messages des règles non respectées, quel que soit le moment où le formulaire les affiche (`validateOn`) : un
// dialog de modification confirmée (`useConfirmEdit`) les montre tout de suite, puisqu'il refuse d'enregistrer.
const getRuleMessages = (modelValue: any, rules: any[], checkArray: boolean = false): string[] => {
  if (!rules || !rules.length) {
    return [];
  }
  const messages: string[] = [];
  if (checkArray) {
    if (modelValue && Array.isArray(modelValue)) {
      for (const value of modelValue) {
        for (const rule of rules) {
          const message = rule(value);
          if (typeof(message) === "string") {
            messages.push(message);
          }
        }
      }
    }
    else {
      for (const rule of rules) {
        const message = rule(modelValue ?? "");
        if (typeof(message) === "string") {
          messages.push(message);
        }
      }
    }
  }
  else {
    for (const rule of rules) {
      const message = rule(modelValue ?? "");
      if (typeof(message) === "string") {
        messages.push(message);
      }
    }
  }
  // Sans doublon (une règle refusée par les deux dates d'une période), puis en une phrase : la suite en minuscules.
  return [...new Set(messages)].map((message, index) => index === 0 ? message : message.toLowerCase());
};

export const useRules = () => {
  const formValidateOn = inject<Ref<"submit" | "input">>("validateOn", ref("input"));
  const submitted = inject<Ref<boolean>>("submitted", ref(false));

  const validateOn = computed((): "input" | "submit" => {
    switch (formValidateOn.value) {
      case "submit": return submitted.value ? "input" : "submit";
      case "input":  return "input";
    }
  });

  const getMessages = (modelValue: any, rules: any[], checkArray: boolean = false): string[] => {
    if (!rules || !rules.length) {
      return [];
    }
    switch (validateOn.value) {
      case "submit":
        if (!submitted.value) {
          return [];
        }
        break;
      case "input":
        break;
    }
    return getRuleMessages(modelValue, rules, checkArray);
  };

  return {
    validateOn,
    getMessages,
    getRuleMessages
  };
}
