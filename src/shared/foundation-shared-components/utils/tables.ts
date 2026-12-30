/**
 * « Tout sélectionner » n'est proposé que jusqu'à ce nombre de lignes, comptées après recherche et filtres. En mode
 * serveur, c'est aussi le plus de lignes que l'API rend en une requête : la liste les charge toutes d'un coup.
 */
export const SELECT_ALL_LIMIT = 500;

/**
 * La plus petite largeur d'une colonne qui a son titre, en px : la place de son en-tête, le début du titre, son tri, son
 * filtre et ses options.
 */
export const TABLE_COLUMN_MIN_WIDTH = 140;

/** La largeur d'une colonne qui n'affiche qu'une icône ou une image, en px : la place de l'icône de son en-tête et du chevron de son menu. */
export const TABLE_ICON_COLUMN_WIDTH = 80;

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
