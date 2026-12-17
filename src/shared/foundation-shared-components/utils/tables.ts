/**
 * La valeur d'une colonne de table dans une ligne, `null` si elle n'en a pas. `key` est un champ de la ligne, ou un
 * chemin (`model.label`) quand la ligne n'a pas de champ de ce nom, comme pour les colonnes de Vuetify.
 */
export const columnValue = (row: object, key: string): unknown => {
  if (key in row) {
    return (row as Record<string, unknown>)[key] ?? null;
  }
  return key.split(".").reduce<unknown>((value, field) => value == null ? null : (value as Record<string, unknown>)[field] ?? null, row);
};
