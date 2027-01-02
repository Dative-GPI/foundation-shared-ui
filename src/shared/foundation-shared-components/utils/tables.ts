/**
 * « Tout sélectionner » n'est proposé que jusqu'à ce nombre de lignes, comptées après recherche et filtres. En mode
 * serveur, c'est aussi le plus de lignes que l'API rend en une requête : la liste les charge toutes d'un coup.
 */
export const SELECT_ALL_LIMIT = 500;

/** La largeur d'une colonne qui n'affiche qu'une icône, en px : sa place, et celle du chevron de son menu de tri et de filtre. */
export const TABLE_ICON_COLUMN_WIDTH = 80;

/** La largeur d'une colonne qui n'affiche qu'une image, en px. */
export const TABLE_IMAGE_COLUMN_WIDTH = 56;

/** La marge à gauche et à droite du contenu d'une cellule de `FSVirtualTableUI`, en px. */
export const TABLE_CELL_PADDING = 8;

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
