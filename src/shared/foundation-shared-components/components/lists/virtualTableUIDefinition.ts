import type { PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";

import type { ColorBase, FSDataTableColumn, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import type { TableFilters } from "@dative-gpi/foundation-shared-components/composables";
import type { ColumnWidths, VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

/** L'affichage d'une table : un tableau, ou des tuiles. */
export type VirtualTableMode = "table" | "iterator";

// Props et événements de FSVirtualTableUI, repris par FSVirtualTable, qui l'enveloppe : voir `omitProps` / `pickProps` /
// `relayEmits` (utils/props.ts). Une seule définition, donc mêmes types et mêmes défauts partout.
export const virtualTableUIPropsDefinition = {
  headers: {
    type: Array as PropType<FSDataTableColumn[]>,
    required: true as const
  },
  columnWidths: {
    // Les largeurs que l'utilisateur a choisies, en px, par colonne (`value`). Elles remplacent celles des `headers`, sans
    // y être : une liste cherche, filtre et trie d'après ses `headers`, et n'a pas à le refaire pour une largeur.
    type: Object as PropType<ColumnWidths>,
    required: false,
    default: () => ({})
  },
  items: {
    // Une entrée par ligne de la liste, `null` pour une ligne pas encore reçue.
    // `any` : sans générique (defineComponent), le type des lignes du consommateur ne peut pas être exprimé ;
    // avec `object`, leurs champs seraient inaccessibles dans les slots.
    type: Array as PropType<any[]>,
    required: true as const
  },
  search: {
    type: String as PropType<string | null>,
    required: false,
    default: null
  },
  filters: {
    // Pour chaque colonne filtrable, ses valeurs, et celles que l'utilisateur a cochées : la liste les fournit.
    type: Object as PropType<TableFilters>,
    required: false,
    default: () => ({})
  },
  sortBy: {
    type: Object as PropType<FSDataTableOrder | null>,
    required: false,
    default: null
  },
  groupBy: {
    // La colonne qui groupe les lignes : la liste les trie d'abord par elle (D19), la table sépare les groupes.
    type: Object as PropType<FSDataTableOrder | null>,
    required: false,
    default: null
  },
  modelValue: {
    // Les `id` des lignes sélectionnées.
    type: Array as PropType<string[]>,
    required: false,
    default: () => []
  },
  selectable: {
    type: Boolean,
    required: false,
    default: true
  },
  singleSelect: {
    type: Boolean,
    required: false,
    default: false
  },
  selectableGroups: {
    // Une case par groupe sélectionne toutes ses lignes, en option (D38). La liste ne la propose que quand elle a toutes
    // ses lignes (mode front, Q21).
    type: Boolean,
    required: false,
    default: false
  },
  itemTo: {
    // La page qu'ouvre un clic sur une ligne. Sans elle, la table lève `click:row`.
    // `any` : la ligne est celle du consommateur, dont le type ne peut pas être exprimé (voir `items`).
    type: [Function, null] as PropType<((item: any) => RouteLocationRaw) | null>,
    required: false,
    default: null
  },
  showSearch: {
    // Sans la recherche, les tuiles n'ont pas non plus leurs boutons « Sort » et « Filter ».
    type: Boolean,
    required: false,
    default: true
  },
  mode: {
    type: String as PropType<VirtualTableMode>,
    required: false,
    default: "table"
  },
  disableTable: {
    type: Boolean,
    required: false,
    default: false
  },
  disableIterator: {
    type: Boolean,
    required: false,
    default: false
  },
  sneakyHeaders: {
    // Les colonnes que les tuiles n'affichent pas.
    type: Array as PropType<string[]>,
    required: false,
    default: () => []
  },
  loading: {
    type: Boolean,
    required: false,
    default: false
  },
  rowHeight: {
    type: Number,
    required: false,
    default: 40
  },
  rowColor: {
    // La couleur d'une ligne, en tableau : sa teinte claire est le fond de la ligne. `null` : le fond de la table.
    type: [Function, null] as PropType<((item: any) => ColorBase | null) | null>,
    required: false,
    default: null
  },
  rowMarked: {
    // Une ligne marquée a un trait épais à son bord gauche, de la couleur de la ligne (`rowColor`) : sans couleur, pas de trait.
    type: [Function, null] as PropType<((item: any) => boolean) | null>,
    required: false,
    default: null
  },
  tileWidth: {
    type: Number,
    required: false,
    default: 348
  },
  tileHeight: {
    // Toutes les tuiles ont la même hauteur : elles se placent sans être mesurées. Une hauteur par tuile est en attente
    // (D38).
    type: Number,
    required: false,
    default: 172
  },
  height: {
    // Sans hauteur, la table défile avec la page ou le FSFadeOut parent.
    type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
    required: false,
    default: null
  }
};

// Chaque validateur vérifie l'argument de l'événement : un argument invalide déclenche un avertissement de Vue.
// - `update:range` : les lignes de la liste affichées, à chaque fois qu'elles changent ;
// - `update:search`, `update:filters`, `update:sortBy` : l'utilisateur a changé la recherche, un filtre ou le tri ;
// - `update:mode` : il a choisi le tableau ou les tuiles ;
// - `update:headers` : il a déplacé, masqué ou réaffiché une colonne. Toutes les colonnes de la table, leurs `index`
//   renumérotés ;
// - `update:columnWidths` : il a changé la largeur d'une colonne. Toutes celles qui sont affichées y sont, à la largeur
//   qu'elles avaient à l'écran : aucune ne s'étire ni ne rétrécit à cause d'une autre ;
// - `update:modelValue` : il a coché ou décoché une ligne ou un groupe, ou vidé la sélection ;
// - `select:all` : il a coché « Tout sélectionner ». La liste sélectionne ses lignes : en mode serveur, elle seule les
//   connaît toutes ;
// - `click:row` : un clic sur une ligne (la ligne), quand elle n'ouvre pas de page (`itemTo`).
export const virtualTableUIEmitsDefinition = {
  "update:range": (range: VirtualRange) => range != null,
  "update:search": (value: string | null) => value === null || typeof value === "string",
  "update:filters": (filters: TableFilters) => filters != null,
  "update:sortBy": (order: FSDataTableOrder | null) => order === null || typeof order === "object",
  "update:mode": (mode: VirtualTableMode) => mode === "table" || mode === "iterator",
  "update:headers": (headers: FSDataTableColumn[]) => Array.isArray(headers),
  "update:columnWidths": (widths: ColumnWidths) => widths != null,
  "update:modelValue": (ids: string[]) => Array.isArray(ids),
  "select:all": () => true,
  // `unknown` : la ligne est celle du consommateur.
  "click:row": (item: unknown) => item != null
};
