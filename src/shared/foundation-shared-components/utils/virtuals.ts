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

const sizeOf = (size: VirtualItemSize, item: any): number => typeof size === "function" ? size(item) : size;

/** Items empilés verticalement (`FSVirtualCol`). */
export const columnLayout = (items: any[], itemHeight: VirtualItemSize, gap: number, itemKey: VirtualItemKey) => {
  let y = 0;
  return items.map((item, index) => {
    const height = sizeOf(itemHeight, item);
    const position = { key: virtualItemKey(item, itemKey), index, x: 0, y, width: "100%", height, item };
    y += height + gap;
    return position;
  });
};

/** Items côte à côte (`FSVirtualRow`). */
export const rowLayout = (items: any[], itemWidth: VirtualItemSize, gap: number, itemKey: VirtualItemKey) => {
  let x = 0;
  return items.map((item, index) => {
    const width = sizeOf(itemWidth, item);
    const position = { key: virtualItemKey(item, itemKey), index, x, y: 0, width, height: "100%", item };
    x += width + gap;
    return position;
  });
};

/** Nombre d'items par rangée de `FSVirtualWrap`. */
const wrapItemsPerRow = (containerWidth: number, itemWidth: number, gap: number): number => {
  return Math.floor(containerWidth / (itemWidth + gap));
};

/** Items en rangées (`FSVirtualWrap`) : autant par rangée que la largeur le permet, étirés pour la remplir. */
export const wrapLayout = (items: any[], containerWidth: number, itemWidth: number, itemHeight: number, gap: number, itemKey: VirtualItemKey) => {
  const perRow = wrapItemsPerRow(containerWidth, itemWidth, gap);
  if (perRow === 0) {
    return [];
  }
  const width = (containerWidth - (perRow - 1) * gap) / perRow;
  return items.map((item, index) => ({
    key: virtualItemKey(item, itemKey),
    index,
    x: (index % perRow) * (width + gap),
    y: Math.floor(index / perRow) * (itemHeight + gap),
    width,
    height: itemHeight,
    item
  }));
};

/** Premier index dont l'item vérifie `predicate`, dans des items où il est faux puis vrai ; `items.length` sinon. */
const firstIndexWhere = <T>(items: T[], predicate: (item: T) => boolean): number => {
  let low = 0;
  let high = items.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (predicate(items[middle])) {
      high = middle;
    }
    else {
      low = middle + 1;
    }
  }
  return low;
};

/**
 * Items rendus : ceux qui chevauchent la fenêtre visible (`windowStart` à `windowEnd`, marge comprise), un item
 * qui la touche seulement n'y étant pas. Les items sont rangés dans l'ordre de leurs positions, comme les placent
 * les fonctions de mise en page : deux recherches dichotomiques trouvent le premier et le dernier, sans parcourir
 * toute la liste à chaque défilement.
 */
export const itemsInWindow = <T>(items: T[], start: (item: T) => number, size: (item: T) => number, windowStart: number, windowEnd: number): T[] => {
  const first = firstIndexWhere(items, item => start(item) + size(item) > windowStart);
  const end = firstIndexWhere(items, item => start(item) >= windowEnd);
  return items.slice(first, Math.max(first, end));
};
