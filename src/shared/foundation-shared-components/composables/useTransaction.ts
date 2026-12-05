import { computed, type Ref, ref } from "vue";
import _ from "lodash";

// Transaction : une valeur modifiée dans un dialog ou un menu, puis validée (dates choisies, traductions). Voir la règle
// « Transaction » de `.claude/rules/components.md`.
//
// - `begin()` : à l'ouverture, les parties sont recopiées depuis la valeur du parent (`fromValue`, copie profonde :
//   modifier les parties ne touche jamais l'objet du parent). Une saisie abandonnée (annuler, fermer) est oubliée à
//   l'ouverture suivante.
// - `actualParts` : les parties modifiées, rien n'est émis pendant la saisie.
// - `commit()` : émet la valeur (`toValue`) et répond `true`, ou ne fait rien et répond `false` s'il manque une partie
//   requise ; `canCommit` dit lequel, pour désactiver le bouton de validation.
export interface TransactionOptions<T, P extends object> {
  modelValue: () => T | null;
  // Les parties d'une valeur. `null` (création) donne les parties vides, ou des valeurs par défaut affichées dans le
  // formulaire ; une valeur existante (mise à jour) n'est jamais complétée par elles.
  fromValue: (value: T | null) => P;
  // La valeur si toutes les parties requises sont renseignées, `null` sinon : jamais complétée par une valeur inventée.
  toValue: (parts: P) => T | null;
  emit: (value: T) => void;
}

export const useTransaction = <T, P extends object>(options: TransactionOptions<T, P>) => {
  const actualParts = ref(options.fromValue(_.cloneDeep(options.modelValue()))) as Ref<P>;

  const value = computed((): T | null => options.toValue(actualParts.value));

  const canCommit = computed((): boolean => value.value != null);

  const begin = (): void => {
    actualParts.value = options.fromValue(_.cloneDeep(options.modelValue()));
  };

  const commit = (): boolean => {
    if (value.value == null) {
      return false;
    }
    // Une copie : le parent ne partage aucun objet avec les parties, qu'une transaction suivante modifierait.
    options.emit(_.cloneDeep(value.value));
    return true;
  };

  return {
    actualParts,
    canCommit,
    begin,
    commit
  };
};
