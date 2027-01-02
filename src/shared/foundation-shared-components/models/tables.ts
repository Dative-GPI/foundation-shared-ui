export interface FSDataTableColumn {
  [key: string]: any;
  text?: string | null;
  value?: string | null;
  index: number;
  hidden: boolean;
  width?: string | number | null;

  // La largeur du contenu de ses cellules dans `FSVirtualTableUI`, en px, quand la liste la connaît : la table y ajoute
  // leurs marges. Elle remplace `width` : la colonne a cette largeur, et au moins celle d'une colonne sans largeur.
  contentWidth?: number | null;

  // La plus petite largeur où le contenu de ses cellules se lit dans `FSVirtualTableUI`, en px, quand 100 px ne suffisent pas :
  // la table y ajoute leurs marges. Ni la place qui manque ni l'utilisateur ne rendent la colonne plus étroite.
  minContentWidth?: number | null;

  // Dans `FSVirtualTableUI`, l'utilisateur peut la déplacer, et la masquer. Vrai par défaut. Une colonne qui ne se déplace pas
  // reste en tête de la table, devant les autres. La seule colonne affichée ne se masque pas.
  movable?: boolean | null;
  hideable?: boolean | null;

  sortable?: boolean | null;
  sort?: ((a: any, b: any) => number) | null;
  sortRaw?: ((a: any, b: any) => number) | null;

  filterable?: boolean | null;
  fixedFilters?: { value: any, text: string }[] | null;
  methodFilter?: ((value: any, property: any) => boolean) | null;
  methodFilterRaw?: ((value: any, item: any) => boolean) | null;
  filter?: ((value: any, search: string, item: any) => boolean) | null;

  innerValue?: ((value: any) => any) | null;

  // Cherchée par la recherche de `FSVirtualTableUI`, affichée ou masquée. Vrai par défaut.
  searchable?: boolean | null;

  // Le contenu de l'en-tête et des cellules dans `FSVirtualTableUI` : au début (par défaut), ou centré (image, icône).
  align?: "start" | "center" | null;

  // L'icône qui remplace le texte dans l'en-tête de `FSVirtualTableUI` (`mdi-wifi`), avec le chevron de son menu de tri et
  // de filtre. Le texte reste le nom de la colonne : au survol de l'icône, pour les lecteurs d'écran, et dans
  // les menus de tri et de filtre des tuiles.
  icon?: string | null;

  // Should not be set directly !
  slotName?: string | null;
}

export interface FSDataTableFilter {
  text: string;
  // Une valeur de la colonne, quel que soit son type (id, libellé, booléen…), ou `null` pour une valeur absente.
  // `any` et non `unknown` : `FSFilterButton` et les consommateurs la lisent comme une chaîne.
  value: any;
  hidden: boolean;
  custom?: boolean;
  filter?: ((value: any, property: any, item: any) => boolean) | null;
}

export interface FSDataTableOrder {
  key: string | null;
  order: "asc" | "desc" | null;
}

export interface FSDataTable {
  headers: FSDataTableColumn[];
  // Les largeurs que l'utilisateur a choisies dans `FSVirtualTableUI`, en px, par colonne (`value`).
  columnWidths?: { [key: string]: number } | null;
  sortBy: FSDataTableOrder | null;
  mode: "table" | "iterator" | null;
  rowsPerPage: -1 | 10 | 30;
  showFilters: boolean;
  filters: { [key: string]: FSDataTableFilter[] };
  page: number;
}