import { computed, ref, shallowRef, type Ref } from "vue";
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

/**
 * Les lignes d'un bloc : les `id` que le serveur lui a donnés, la liste de l'instance de `getMany` qui les a reçues, et
 * tous les `id` de cette réponse, qui peut couvrir plusieurs blocs.
 */
interface Block<T> {
  ids: string[];
  source: Ref<T[]>;
  responseIds: Set<string>;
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
 *
 * Chaque bloc lit ses lignes dans la liste de l'instance de `getMany` qui les a reçues, que les notifications de Bones
 * tiennent à jour : une entité modifiée change sur place, une entité retirée disparaît et les lignes d'après remontent
 * d'une place, une entité ajoutée apparaît une fois. Avec `compare`, le tri du serveur, les lignes reçues sont retriées
 * entre elles : une entité modifiée ou ajoutée prend son rang parmi elles.
 * @param compare l'ordre du serveur, `null` sans tri
 */
export const useTableBlocks = <T extends { id: string }>(
  { blockSize, maxBlocks }: TableBlocksOptions,
  compare: () => ((a: T, b: T) => number) | null = () => null
) => {
  // Les blocs reçus, par numéro. Chaque réponse donne une nouvelle Map : les entités ne sont pas réactives.
  const blocks = shallowRef(new Map<number, Block<T>>());
  // Le nombre de lignes de la liste, `null` tant qu'il n'est pas connu.
  const total = ref<number | null>(null);
  // Sans le total, la liste s'arrête à la dernière ligne reçue.
  const reached = ref(0);
  // Les positions, dans l'ordre, des lignes reçues une seconde fois : elles sont cachées. Elles le restent quand leur
  // bloc est oublié, pour que les lignes d'après ne bougent pas.
  const hiddenPositions = shallowRef<number[]>([]);

  const length = computed((): number => total.value ?? reached.value);

  // Le nombre de positions cachées dans un bloc : celles des lignes reçues une seconde fois.
  const hiddenIn = (block: number): number =>
    hiddenPositions.value.filter(position => Math.floor(position / blockSize) === block).length;

  // Les lignes de chaque bloc reçu, lues dans la liste de son instance : sans les entités retirées, ni les positions
  // cachées ou au-delà de la fin. Une entité que Bones a ajoutée à une liste, et qu'aucun bloc n'a reçue du serveur, est
  // ajoutée une fois, au dernier bloc de cette liste. Une entité de la réponse dont le bloc a été oublié n'en est pas une.
  const receivedRows = computed((): Map<number, T[]> => {
    const sorted = _.sortBy([...blocks.value], ([block]) => block);
    const receivedIds = new Set(sorted.flatMap(([, { ids }]) => ids));
    const lastBlocks = new Map(sorted.map(([block, { source }]) => [source, block]));
    const hidden = new Set(hiddenPositions.value);
    const added = new Set<string>();
    const result = new Map<number, T[]>();
    for (const [block, { ids, source, responseIds }] of sorted) {
      const byId = new Map(source.value.map(entity => [entity.id, entity]));
      const rows = _.compact(ids.map((id, index) => {
        const position = block * blockSize + index;
        return position < length.value && !hidden.has(position) ? byId.get(id) : null;
      }));
      if (lastBlocks.get(source) === block) {
        for (const entity of source.value) {
          if (!responseIds.has(entity.id) && !receivedIds.has(entity.id) && !added.has(entity.id)) {
            added.add(entity.id);
            rows.push(entity);
          }
        }
      }
      result.set(block, rows);
    }
    return result;
  });

  // Le nombre de lignes affichées pour un bloc : ses lignes s'il est reçu, sinon ses positions sur le serveur.
  const sizeOf = (block: number): number => receivedRows.value.get(block)?.length
    ?? Math.max(0, Math.min(blockSize, length.value - block * blockSize) - hiddenIn(block));

  // Une entrée par ligne affichée, `null` tant qu'elle n'est pas reçue. Avec `compare`, les lignes reçues sont retriées
  // entre elles, aux places des lignes reçues : une entité modifiée ou ajoutée y prend son rang.
  const items = computed((): (T | null)[] => {
    const rows: (T | null)[] = [];
    for (let block = 0; block * blockSize < length.value; block++) {
      const received = receivedRows.value.get(block);
      rows.push(...(received ?? new Array<null>(sizeOf(block)).fill(null)));
    }
    const comparison = compare();
    if (comparison == null) {
      return rows;
    }
    const sorted = _.compact(rows).sort(comparison);
    let next = 0;
    return rows.map(row => row == null ? null : sorted[next++]);
  });

  // Le bloc de la ligne affichée à `index`, d'après le nombre de lignes affichées de chaque bloc avant elle.
  const blockOf = (index: number): number => {
    let start = 0;
    let block = 0;
    for (; block * blockSize < length.value; block++) {
      const size = sizeOf(block);
      if (index < start + size) {
        return block;
      }
      start += size;
    }
    return block + Math.floor((index - start) / blockSize);
  };

  const has = (block: number): boolean => blocks.value.has(block);

  // Sans le total, tout bloc peut exister.
  const exists = (block: number): boolean => block >= 0 && (total.value == null || block * blockSize < total.value);

  // Moins de lignes que demandé : la liste s'arrête là.
  const updateEnd = ({ skip, take }: TableSlice, ids: string[]) => {
    const end = skip + ids.length;
    reached.value = Math.max(reached.value, end);
    if (ids.length < take) {
      total.value = Math.min(total.value ?? end, end);
    }
  };

  // Une ligne déjà affichée revient : la liste a changé sur le serveur entre deux requêtes. Sa nouvelle copie est cachée.
  const hideRepeated = ({ skip, take }: TableSlice, ids: string[]) => {
    const shownIds = new Set(_.compact(items.value).map(item => item.id));
    const positions = hiddenPositions.value.filter(position => position < skip || position >= skip + take);
    ids.forEach((id, index) => {
      if (shownIds.has(id)) {
        positions.push(skip + index);
      }
      shownIds.add(id);
    });
    hiddenPositions.value = _.sortBy(positions);
  };

  // Garde les `maxBlocks` blocs les plus proches de `around`, et toujours tous ceux de `around`.
  const keepClosest = (all: Map<number, Block<T>>, around: BlockRange): Map<number, Block<T>> => {
    const distance = (block: number) => Math.max(around.first - block, block - around.last, 0);
    const kept = _.sortBy([...all.keys()], distance).slice(0, Math.max(maxBlocks, around.last - around.first + 1));
    return new Map(kept.map(block => [block, all.get(block)!]));
  };

  // Range les lignes d'une réponse, lues dans `source`, la liste de l'instance de `getMany` qui l'a reçue. `around` :
  // les blocs utiles en ce moment.
  const store = (slice: TableSlice, source: Ref<T[]>, around: BlockRange) => {
    const ids = source.value.map(entity => entity.id);
    updateEnd(slice, ids);
    hideRepeated(slice, ids);
    const all = new Map(blocks.value);
    const responseIds = new Set(ids);
    _.chunk(ids, blockSize).forEach((blockIds, index) => all.set(slice.skip / blockSize + index, { ids: blockIds, source, responseIds }));
    blocks.value = keepClosest(all, around);
  };

  // Les listes que lisent les blocs gardés : leurs instances de `getMany` ne peuvent pas servir à une autre demande.
  const isUsed = (source: Ref<T[]>): boolean => [...blocks.value.values()].some(block => block.source === source);

  // Oublie les blocs lus dans `source`, pour que son instance serve à une autre demande.
  const release = (source: Ref<T[]>) => {
    blocks.value = new Map([...blocks.value].filter(([, block]) => block.source !== source));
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
    isUsed,
    release,
    setTotal,
    clear
  };
};
