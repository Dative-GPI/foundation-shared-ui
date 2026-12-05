import { computed, type Ref, ref } from "vue";
import _ from "lodash";

// Modification confirmée : une valeur modifiée dans un dialog ou un menu, puis enregistrée par son bouton de validation
// (dates choisies, traductions), comme le `VConfirmEdit` de Vuetify. Voir la règle « Modification confirmée » de
// `.claude/rules/components.md`.
//
// - `edit()` : à l'ouverture, les parties sont recopiées depuis la valeur du parent (`fromValue`, copie profonde :
//   modifier les parties ne touche jamais l'objet du parent). Une saisie abandonnée (annuler, fermer) est oubliée à
//   l'ouverture suivante.
// - `actualParts` : les parties modifiées, rien n'est émis pendant la saisie ; `actualValue` : la valeur qu'elles donnent,
//   que le formulaire du dialog vérifie avec les règles du champ.
// - `save()` : émet la valeur (`toValue`) et répond `true`, ou ne fait rien et répond `false` s'il manque une partie
//   requise ; `canSave` le dit, pour désactiver le bouton de validation.
export interface ConfirmEditOptions<T, P extends object> {
  modelValue: () => T | null;
  // Les parties d'une valeur. `null` (création) donne les parties vides, ou des valeurs par défaut affichées dans le
  // formulaire ; une valeur existante (mise à jour) n'est jamais complétée par elles.
  fromValue: (value: T | null) => P;
  // La valeur si toutes les parties requises sont renseignées, `null` sinon : jamais complétée par une valeur inventée.
  toValue: (parts: P) => T | null;
  emit: (value: T) => void;
}

export const useConfirmEdit = <T, P extends object>(options: ConfirmEditOptions<T, P>) => {
  const actualParts = ref(options.fromValue(_.cloneDeep(options.modelValue()))) as Ref<P>;

  const actualValue = computed((): T | null => options.toValue(actualParts.value));

  const canSave = computed((): boolean => actualValue.value != null);

  const edit = (): void => {
    actualParts.value = options.fromValue(_.cloneDeep(options.modelValue()));
  };

  const save = (): boolean => {
    if (!canSave.value) {
      return false;
    }
    // Une copie : le parent ne partage aucun objet avec les parties, qu'une modification suivante changerait.
    options.emit(_.cloneDeep(actualValue.value!));
    return true;
  };

  return {
    actualParts,
    actualValue,
    canSave,
    edit,
    save
  };
};
