import type { PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";

import type { FSDataTableColumn, FSDataTableFilter, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

/** L'affichage d'une table : un tableau, ou des tuiles. */
export type VirtualTableMode = "table" | "iterator";

// Props et événements de FSVirtualTableUI, repris par FSVirtualTable, qui l'enveloppe : voir `omitProps` / `pickProps` /
// `relayEmits` (utils/props.ts). Une seule définition, donc mêmes types et mêmes défauts partout.
export const virtualTableUIPropsDefinition = {
  headers: {
    type: Array as PropType<FSDataTableColumn[]>,
    required: true as const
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
    // Pour chaque colonne filtrable, ses valeurs, et celles que l'utilisateur a masquées : la liste les fournit.
    type: Object as PropType<Record<string, FSDataTableFilter[]>>,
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
    // Une case par groupe sélectionne toutes ses lignes. La liste la retire quand elle n'a pas toutes ses lignes (mode
    // serveur, Q21).
    type: Boolean,
    required: false,
    default: true
  },
  itemTo: {
    // La page qu'ouvre un clic sur une ligne. Sans elle, la table lève `click:row`.
    // `any` : la ligne est celle du consommateur, dont le type ne peut pas être exprimé (voir `items`).
    type: [Function, null] as PropType<((item: any) => RouteLocationRaw) | null>,
    required: false,
    default: null
  },
  showSearch: {
    type: Boolean,
    required: false,
    default: true
  },
  showFilters: {
    // La ligne des filtres est affichée. Un bouton à côté de la recherche l'affiche ou la masque.
    type: Boolean,
    required: false,
    default: false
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
  tileWidth: {
    type: Number,
    required: false,
    default: 352
  },
  tileHeight: {
    // Toutes les tuiles ont la même hauteur : elles se placent sans être mesurées.
    type: Number,
    required: false,
    default: 200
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
// - `update:headers` : l'utilisateur a masqué, réaffiché ou déplacé une colonne (toutes les colonnes) ;
// - `update:showFilters`, `update:mode` : il a affiché ou masqué les filtres, choisi le tableau ou les tuiles ;
// - `update:modelValue` : il a coché ou décoché une ligne ou un groupe, ou vidé la sélection ;
// - `select:all` : il a coché « Tout sélectionner ». La liste sélectionne ses lignes : en mode serveur, elle seule les
//   connaît toutes ;
// - `click:row` : un clic sur une ligne (la ligne), quand elle n'ouvre pas de page (`itemTo`).
export const virtualTableUIEmitsDefinition = {
  "update:range": (range: VirtualRange) => range != null,
  "update:search": (value: string | null) => value === null || typeof value === "string",
  "update:filters": (filters: Record<string, FSDataTableFilter[]>) => filters != null,
  "update:sortBy": (order: FSDataTableOrder | null) => order === null || typeof order === "object",
  "update:headers": (headers: FSDataTableColumn[]) => Array.isArray(headers),
  "update:showFilters": (value: boolean) => typeof value === "boolean",
  "update:mode": (mode: VirtualTableMode) => mode === "table" || mode === "iterator",
  "update:modelValue": (ids: string[]) => Array.isArray(ids),
  "select:all": () => true,
  // `unknown` : la ligne est celle du consommateur.
  "click:row": (item: unknown) => item != null
};
