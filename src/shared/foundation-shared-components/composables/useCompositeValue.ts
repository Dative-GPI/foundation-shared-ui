import { type Ref, ref, watch } from "vue";
import _ from "lodash";

// Champ composé : sa valeur (`modelValue`) se construit à partir de parties saisies séparément (nombre + unité,
// latitude + longitude, jours + heure…). Voir la règle « Champ composé » de `.claude/rules/components.md`.
//
// - `actualParts` : les parties affichées. Elles peuvent ne plus correspondre à la valeur du parent (état « dirty » :
//   une unité choisie, un nombre vide), d'où un état local.
// - `update(changes)` : une partie saisie. La valeur est recalculée (`toValue`) : complète, ou `null` s'il manque une
//   partie requise, jamais complétée par une valeur inventée. Elle n'est émise que si elle diffère de la dernière émise.
// - `modelValue` qui change : si c'est l'écho de la dernière valeur émise, les parties restent telles quelles (« Day »
//   reste choisi quand le nombre vidé a émis `null`) ; sinon (chargement, réinitialisation), elles sont recalculées
//   depuis la valeur (`fromValue`), `null` remettant le champ à vide.
export interface CompositeValueOptions<T, P extends object, C = void> {
  modelValue: () => T | null;
  fromValue: (value: T | null) => P;
  // `context` : ce que l'appelant de `update` passe en plus (FSMapAddressField : recherche immédiate ou différée).
  // Asynchrone, seul le résultat du dernier `update` est émis.
  toValue: (parts: P, context: C) => T | null | Promise<T | null>;
  emit: (value: T | null) => void;
}

export const useCompositeValue = <T, P extends object, C = void>(options: CompositeValueOptions<T, P, C>) => {
  const actualParts = ref(options.fromValue(options.modelValue())) as Ref<P>;

  let lastValue: T | null = options.modelValue();
  let lastUpdate = 0;

  const update = async (changes: Partial<P>, context: C): Promise<void> => {
    actualParts.value = { ...actualParts.value, ...changes };
    const updateId = ++lastUpdate;
    const value = await options.toValue(actualParts.value, context);
    if (updateId !== lastUpdate || _.isEqual(value, lastValue)) {
      return;
    }
    lastValue = value;
    options.emit(value);
  };

  watch(options.modelValue, (value) => {
    if (_.isEqual(value, lastValue)) {
      return;
    }
    lastValue = value;
    // Une saisie en cours (recherche asynchrone) est remplacée par la valeur du parent.
    lastUpdate++;
    actualParts.value = options.fromValue(value);
  });

  return {
    actualParts,
    update
  };
};
