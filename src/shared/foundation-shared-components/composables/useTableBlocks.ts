import { computed, ref, shallowRef } from "vue";
import _ from "lodash";

/** Des lignes qui se suivent dans une liste : `take` lignes à partir de `skip`. */
export interface TableSlice {
  skip: number;
  take: number;
}

/** Des blocs qui se suivent, du premier au dernier. */
export interface BlockRange {
  first: number;
  last: number;
}

export interface TableBlocksOptions {
  /** Nombre de lignes par bloc. */
  blockSize: number;
  /** Nombre de blocs gardés en mémoire. */
  maxBlocks: number;
}

/**
 * Les lignes reçues d'une liste chargée au fil du défilement (`useServerTable`), rangées par blocs de `blockSize` lignes.
 * Au-delà de `maxBlocks`, les blocs les plus éloignés de l'endroit affiché sont oubliés.
 *
 * La liste peut changer sur le serveur entre deux requêtes : une ligne déjà reçue peut revenir dans la réponse suivante.
 * Elle n'est alors affichée qu'une fois, et les lignes d'après remontent d'une place.
 */
export const useTableBlocks = <T extends { id: string }>({ blockSize, maxBlocks }: TableBlocksOptions) => {
  // Les lignes reçues, par numéro de bloc. Chaque réponse donne une nouvelle Map : les entités ne sont pas réactives.
  const blocks = shallowRef(new Map<number, T[]>());
  // Le nombre de lignes de la liste, `null` tant qu'il n'est pas connu.
  const total = ref<number | null>(null);
  // Sans le total, la liste s'arrête à la dernière ligne reçue.
  const reached = ref(0);
  // Les positions, dans l'ordre, des lignes reçues une seconde fois : elles sont cachées. Elles le restent quand leur
  // bloc est oublié, pour que les lignes d'après ne bougent pas.
  const hiddenPositions = shallowRef<number[]>([]);

  // Une entrée par ligne de la liste, `null` tant qu'elle n'est pas reçue. Les lignes cachées n'y sont pas.
  const items = computed((): (T | null)[] => {
    const length = total.value ?? reached.value;
    const rows = new Array<T | null>(length).fill(null);
    for (const [block, blockRows] of blocks.value) {
      blockRows.forEach((row, index) => {
        rows[block * blockSize + index] = row;
      });
    }
    // La liste a pu raccourcir : les lignes reçues au-delà de sa fin n'existent plus.
    rows.length = length;
    const hidden = new Set(hiddenPositions.value);
    return hidden.size === 0 ? rows : rows.filter((_row, position) => !hidden.has(position));
  });

  // Le bloc de la ligne affichée à `index` : chaque ligne cachée avant elle l'a fait remonter d'une place.
  const blockOf = (index: number): number => {
    let position = index;
    for (const hidden of hiddenPositions.value) {
      if (hidden <= position) {
        position++;
      }
    }
    return Math.floor(position / blockSize);
  };

  const has = (block: number): boolean => blocks.value.has(block);

  // Sans le total, tout bloc peut exister.
  const exists = (block: number): boolean => block >= 0 && (total.value == null || block * blockSize < total.value);

  // Moins de lignes que demandé : la liste s'arrête là.
  const updateEnd = ({ skip, take }: TableSlice, rows: T[]) => {
    const end = skip + rows.length;
    reached.value = Math.max(reached.value, end);
    if (rows.length < take) {
      total.value = Math.min(total.value ?? end, end);
    }
  };

  // Une ligne déjà affichée revient : la liste a changé sur le serveur entre deux requêtes. Sa nouvelle copie est cachée.
  const hideRepeated = ({ skip, take }: TableSlice, rows: T[]) => {
    const shownIds = new Set(_.compact(items.value).map(item => item.id));
    const positions = hiddenPositions.value.filter(position => position < skip || position >= skip + take);
    rows.forEach((row, index) => {
      if (shownIds.has(row.id)) {
        positions.push(skip + index);
      }
      shownIds.add(row.id);
    });
    hiddenPositions.value = _.sortBy(positions);
  };

  // Garde les `maxBlocks` blocs les plus proches de `around`, et toujours tous ceux de `around`.
  const keepClosest = (received: Map<number, T[]>, around: BlockRange): Map<number, T[]> => {
    const distance = (block: number) => Math.max(around.first - block, block - around.last, 0);
    const kept = _.sortBy([...received.keys()], distance).slice(0, Math.max(maxBlocks, around.last - around.first + 1));
    return new Map(kept.map(block => [block, received.get(block) ?? []]));
  };

  // Range les lignes d'une réponse. `around` : les blocs utiles en ce moment.
  const store = (slice: TableSlice, rows: T[], around: BlockRange) => {
    updateEnd(slice, rows);
    hideRepeated(slice, rows);
    const received = new Map(blocks.value);
    _.chunk(rows, blockSize).forEach((blockRows, index) => received.set(slice.skip / blockSize + index, blockRows));
    blocks.value = keepClosest(received, around);
  };

  // Le total arrive après coup : une réponse incomplète a pu donner avant lui la fin de la liste.
  const setTotal = (count: number) => {
    total.value ??= count;
  };

  const clear = () => {
    blocks.value = new Map();
    total.value = null;
    reached.value = 0;
    hiddenPositions.value = [];
  };

  return {
    total,
    items,
    blockOf,
    has,
    exists,
    store,
    setTotal,
    clear
  };
};
