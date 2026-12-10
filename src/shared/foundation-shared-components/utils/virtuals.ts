import { toRaw } from "vue";

import { uuidv4 } from "@dative-gpi/bones-ui/tools";

/** Une taille fixe, ou calculée pour chaque item (la taille est rarement un champ de l'objet). */
// `any` : les composants virtuels n'ont pas de générique (defineComponent), le type des items du consommateur
// ne peut pas être exprimé ; avec `object`, une fonction typée sur sa classe (`(item: DeviceOrganisationInfos) => number`) serait refusée.
export type VirtualItemSize = number | ((item: any) => number);

/** Le champ qui identifie un item, ou une fonction qui calcule son identifiant (une clé composée de plusieurs champs). */
export type VirtualItemKey = string | ((item: any) => string | number);

const generatedKeys = new WeakMap<object, string>();

/**
 * Clé d'un item : celle que calcule `itemKey` quand c'est une fonction, son champ `itemKey` quand il en a un,
 * sinon un identifiant généré une seule fois pour cet objet. La clé suit donc l'objet : un item ajouté ou
 * supprimé au milieu de la liste ne change pas celle des autres.
 */
export const virtualItemKey = (item: object, itemKey: VirtualItemKey): string | number => {
  if (typeof itemKey === "function") {
    return itemKey(item);
  }
  const ownKey = (item as Record<string, unknown>)[itemKey];
  if (typeof ownKey === "string" || typeof ownKey === "number") {
    return ownKey;
  }
  let key = generatedKeys.get(item);
  if (key == null) {
    key = uuidv4();
    generatedKeys.set(item, key);
  }
  return key;
};

/**
 * Mise en page d'une liste sur un axe : début et taille de chaque item, et longueur totale. Rien n'est stocké par
 * item quand la taille est fixe ; une taille calculée par une fonction tient dans un seul tableau de positions.
 */
export interface AxisLayout {
  count: number;
  total: number;
  start: (index: number) => number;
  size: (index: number) => number;
}

/**
 * Items placés les uns après les autres (`FSVirtualCol`, `FSVirtualRow`, les lignes de `FSVirtualGrid`), séparés
 * par `gap`. Avec une taille fixe, seule la longueur de la liste est lue. Une taille calculée par une fonction lit
 * chaque item tel que la liste le donne (réactif si elle l'est) : un champ modifié sur place qui la change refait la
 * mise en page. L'itérateur de la liste les enveloppe comme le `v-for` de Vue, en suivant la liste en entier (ajout,
 * retrait, remplacement d'un item) sans suivre la position de chacun.
 */
const fixedAxisLayout = (count: number, size: number, gap: number): AxisLayout => ({
  count,
  total: count ? count * (size + gap) - gap : 0,
  start: index => index * (size + gap),
  size: () => size
});

export const axisLayout = (items: any[], size: VirtualItemSize, gap: number): AxisLayout => {
  const count = items.length;
  if (typeof size === "number") {
    return fixedAxisLayout(count, size, gap);
  }
  // Début de chaque item, et en dernier la fin de la liste (gap compris).
  const starts = new Float64Array(count + 1);
  let index = 0;
  for (const item of items) {
    starts[index + 1] = starts[index] + size(item) + gap;
    index++;
  }
  return {
    count,
    total: count ? starts[count] - gap : 0,
    start: index => starts[index],
    size: index => starts[index + 1] - starts[index] - gap
  };
};

/** Tuiles en rangées (`FSVirtualWrap`) : autant par rangée que la largeur le permet, étirées pour la remplir. */
export interface WrapLayout {
  perRow: number;
  rows: AxisLayout;
  place: (index: number) => { x: number, y: number, width: number, height: number };
}

export const wrapLayout = (items: any[], containerWidth: number, itemWidth: number, itemHeight: number, gap: number): WrapLayout => {
  const perRow = Math.floor(containerWidth / (itemWidth + gap));
  const rowsCount = perRow > 0 ? Math.ceil(items.length / perRow) : 0;
  const width = perRow > 0 ? (containerWidth - (perRow - 1) * gap) / perRow : 0;
  const rows = fixedAxisLayout(rowsCount, itemHeight, gap);
  return {
    perRow,
    rows,
    // Sa rangée, puis sa place dans la rangée.
    place: index => ({ x: (index % perRow) * (width + gap), y: rows.start(Math.floor(index / perRow)), width, height: itemHeight })
  };
};

/**
 * Index des items rendus, de `first` à `end` exclu : ceux qui chevauchent la fenêtre visible (`windowStart` à
 * `windowEnd`, marge comprise), un item qui la touche seulement n'y étant pas. Les positions croissent avec l'index :
 * deux recherches dichotomiques les trouvent sans parcourir la liste à chaque défilement.
 */
export const indexesInWindow = (layout: AxisLayout, windowStart: number, windowEnd: number): { first: number, end: number } => {
  const firstIndexWhere = (predicate: (index: number) => boolean): number => {
    let low = 0;
    let high = layout.count;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (predicate(middle)) {
        high = middle;
      }
      else {
        low = middle + 1;
      }
    }
    return low;
  };
  const first = firstIndexWhere(index => layout.start(index) + layout.size(index) > windowStart);
  const end = firstIndexWhere(index => layout.start(index) >= windowEnd);
  return { first, end: Math.max(first, end) };
};

/**
 * Les items rendus, de `first` à `end` exclu, avec leur clé et leur position : seuls ceux-là ont un objet. L'item est
 * celui de la liste, réactif si elle l'est. Une clé lue par son champ se lit sur l'objet brut, pour qu'un item garde
 * sa clé générée qu'il soit réactif ou non (`[item, ...items.value]`).
 */
export const placeItems = <P extends object>(items: any[], itemKey: VirtualItemKey, first: number, end: number, place: (index: number) => P) => {
  const placed: (P & { key: string | number, index: number, item: any })[] = [];
  for (let index = first; index < end; index++) {
    const item = items[index];
    const key = typeof itemKey === "function" ? itemKey(item) : virtualItemKey(toRaw(item), itemKey);
    placed.push({ key, index, ...place(index), item });
  }
  return placed;
};
