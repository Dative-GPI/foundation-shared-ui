import _ from "lodash";
import { toRaw, type StyleValue } from "vue";

import { uuidv4 } from "@dative-gpi/bones-ui/tools";

/** Une taille fixe, ou calculée pour chaque item (la taille est rarement un champ de l'objet). */
// `any` : les composants virtuels n'ont pas de générique (defineComponent), le type des items du consommateur
// ne peut pas être exprimé ; avec `object`, une fonction typée sur sa classe (`(item: DeviceOrganisationInfos) => number`) serait refusée.
export type VirtualItemSize = number | ((item: any) => number);

/** Le champ qui identifie un item, ou une fonction qui calcule son identifiant (une clé composée de plusieurs champs). */
export type VirtualItemKey = string | ((item: any) => string | number);

/** Les items rendus d'une liste virtuelle, marge comprise : de l'index `first` à l'index `end`, exclu. */
export interface VirtualRange {
  first: number;
  end: number;
}

/**
 * Une colonne de `FSVirtualGrid` : `value` est le champ de l'item qu'elle affiche. Avec `grow`, elle prend sa part de
 * la largeur restante.
 */
export interface VirtualGridColumn {
  text?: string | null;
  value: string;
  width?: string | number | null;
  grow?: boolean | null;
  // Le sens du tri de la liste par cette colonne, annoncé aux lecteurs d'écran (`aria-sort` de son en-tête).
  sort?: "ascending" | "descending" | null;
  // Le contenu de l'en-tête et des cellules, au début (par défaut), centré (une image, une icône) ou à la fin.
  align?: "start" | "center" | "end" | null;
  // L'utilisateur peut changer sa largeur, par le bord droit de son en-tête.
  resizable?: boolean | null;
  // La plus petite largeur que l'utilisateur peut lui donner (`DEFAULT_COLUMN_WIDTH` sans elle), et que la grille lui laisse
  // quand elle a `grow`.
  minWidth?: number | null;
  // L'utilisateur peut la déplacer, en tirant son en-tête ou au clavier. Une colonne fixe garde sa place, et aucune ne passe de
  // l'autre côté.
  movable?: boolean | null;
  // La dernière colonne : elle a toute la place que les autres laissent, pendant un redimensionnement aussi, et au moins sa
  // largeur.
  fill?: boolean | null;
}

/** Un déplacement de colonne de `FSVirtualGrid` : `column` se place devant `before`, ou après toutes les autres (`null`). */
export interface ColumnMove {
  column: string;
  before: string | null;
}

/** La largeur de chaque colonne d'une grille, en px, par colonne (`value`). */
export type ColumnWidths = Record<string, number>;

/** La classe et le style que `FSVirtualGrid` ajoute à une ligne, d'après son item. `any` : voir `VirtualItemSize`. */
export type VirtualRowAttrs = (item: any) => { class: string | null, style: StyleValue } | null;

/** La largeur d'une colonne de `FSVirtualGrid` qui n'en a pas, en px, avant qu'elle prenne sa part de la place restante. */
export const DEFAULT_COLUMN_WIDTH = 100;

/**
 * La largeur de chaque colonne de `FSVirtualGrid`, en px. Celles qui ont `grow` se partagent la place restante, en proportion
 * de leur largeur. Une colonne qui y aurait moins que son `minWidth` le garde, et les autres se partagent le reste. Quand la
 * place manque pour toutes, chacune garde sa largeur ou son minimum, et la grille défile.
 */
export const growColumns = (columns: { width: number, minWidth: number, grow: boolean }[], availableWidth: number): number[] => {
  const smallest = columns.map(({ width, minWidth, grow }) => grow ? Math.max(width, minWidth) : width);
  // Celles qui prennent leur part, les autres gardant `smallest` : à chaque tour, sans celles qui y auraient trop peu.
  let growing = columns.flatMap(({ grow }, index) => grow ? [index] : []);
  let tooNarrow: number[] = [];
  let factor = 0;
  do {
    const kept = _.sum(smallest) - _.sumBy(growing, index => smallest[index]);
    factor = (availableWidth - kept) / _.sumBy(growing, index => columns[index].width);
    tooNarrow = growing.filter(index => columns[index].width * factor < smallest[index]);
    growing = _.difference(growing, tooNarrow);
  } while (tooNarrow.length > 0);
  return smallest.map((width, index) => growing.includes(index) ? columns[index].width * factor : width);
};

/**
 * Une colonne de `FSVirtualGrid` que l'utilisateur tient à `delta` px de sa place. Elle reste entre les colonnes fixes qui
 * l'entourent. Dès qu'elle couvre la moitié d'une autre, celle-ci glisse de sa largeur pour lui laisser la place.
 *
 * - `offsets` : de combien chaque colonne s'écarte de sa place, en px ;
 * - `target` : la place où la colonne tenue se poserait.
 */
export const holdColumn = (columns: { width: number, movable: boolean }[], gap: number, held: number, delta: number): { offsets: number[], target: number } => {
  const starts = columns.map((_column, index) => _.sumBy(columns.slice(0, index), "width") + index * gap);
  const end = (index: number): number => starts[index] + columns[index].width;
  const middle = (index: number): number => starts[index] + columns[index].width / 2;

  // Les colonnes parmi lesquelles elle se déplace.
  const first = _.findLastIndex(columns, column => !column.movable, held) + 1;
  const nextFixed = _.findIndex(columns, column => !column.movable, held);
  const last = (nextFixed < 0 ? columns.length : nextFixed) - 1;

  const offset = _.clamp(delta, starts[first] - starts[held], end(last) - end(held));
  const shift = columns[held].width + gap;
  const offsets = columns.map((_column, index) => {
    if (index > held && index <= last && end(held) + offset > middle(index)) {
      return -shift;
    }
    if (index < held && index >= first && starts[held] + offset < middle(index)) {
      return shift;
    }
    return index === held ? offset : 0;
  });
  const passed = (index: number): number => index === held ? 0 : -Math.sign(offsets[index]);
  return { offsets, target: held + _.sumBy(_.range(columns.length), passed) };
};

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

const fixedAxisLayout = (count: number, size: number, gap: number): AxisLayout => ({
  count,
  total: count ? count * (size + gap) - gap : 0,
  start: index => index * (size + gap),
  size: () => size
});

/**
 * Items placés les uns après les autres (`FSVirtualCol`, `FSVirtualRow`, les lignes de `FSVirtualGrid`), séparés
 * par `gap`. Avec une taille fixe, seule la longueur de la liste est lue.
 *
 * Une taille calculée par une fonction suit la liste en entier : un item ajouté, retiré ou remplacé refait la mise en
 * page. Par défaut, la fonction reçoit l'objet brut : un champ modifié sur place (`item.large = true`) ne la refait
 * pas, et aucun item n'est enveloppé dans un proxy réactif. Avec `reactiveSize`, elle reçoit l'item tel que la liste
 * le donne (réactif si elle l'est), comme le `v-for` de Vue : un champ modifié sur place qu'elle lit refait la mise
 * en page, au prix d'un proxy et d'une dépendance par item.
 */
export const axisLayout = (items: any[], size: VirtualItemSize, gap: number, reactiveSize: boolean): AxisLayout => {
  const count = items.length;
  if (typeof size === "number") {
    return fixedAxisLayout(count, size, gap);
  }
  let sizedItems: Iterable<any> = items;
  let sizeOf = size;
  if (!reactiveSize) {
    // Créer l'itérateur d'une liste réactive la suit en entier ; les items sont ensuite lus sur le tableau brut.
    items[Symbol.iterator]();
    sizedItems = toRaw(items);
    // Le tableau brut peut contenir des items réactifs (`[item, ...items.value]`) : chacun est lu sur son objet brut.
    sizeOf = item => size(toRaw(item));
  }
  // Début de chaque item, et en dernier la fin de la liste (gap compris).
  const starts = new Float64Array(count + 1);
  let index = 0;
  for (const item of sizedItems) {
    starts[index + 1] = starts[index] + sizeOf(item) + gap;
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
export const indexesInWindow = (layout: AxisLayout, windowStart: number, windowEnd: number): VirtualRange => {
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

const placedItemKey = (item: any, index: number, itemKey: VirtualItemKey): string | number => {
  if (item == null) {
    return `not-received-${index}`;
  }
  return typeof itemKey === "function" ? itemKey(item) : virtualItemKey(toRaw(item), itemKey);
};

/**
 * Les items rendus, de `first` à `end` exclu, avec leur clé et leur position : seuls ceux-là ont un objet. L'item est
 * celui de la liste, réactif si elle l'est. Une clé lue par son champ se lit sur l'objet brut, pour qu'un item garde
 * sa clé générée qu'il soit réactif ou non (`[item, ...items.value]`). Un item pas encore reçu (`null`, dans une liste
 * chargée par blocs) n'a pas d'identifiant : sa clé vient de sa position.
 */
export const placeItems = <P extends object>(items: any[], itemKey: VirtualItemKey, first: number, end: number, place: (index: number) => P) => {
  const placed: (P & { key: string | number, index: number, item: any })[] = [];
  for (let index = first; index < end; index++) {
    const item = items[index];
    placed.push({ key: placedItemKey(item, index, itemKey), index, ...place(index), item });
  }
  return placed;
};
