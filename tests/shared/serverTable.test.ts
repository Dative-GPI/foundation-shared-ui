import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRenderer, isReactive } from "vue";

import { ComposableFactory } from "@dative-gpi/bones-ui/core";

import { useServerTable, type ServerTableOptions, type TableCriteria, type TableQuery } from "../../src/shared/foundation-shared-components/composables/useServerTable";
import type { TableSlice } from "../../src/shared/foundation-shared-components/composables/useTableBlocks";
import type { FSDataTableColumn } from "../../src/shared/foundation-shared-components/models/tables";

interface Device { id: string }

const deviceAt = (index: number): Device => ({ id: `device-${index}` });

const idsOf = (first: number, end: number) => Array.from({ length: end - first }, (_, index) => `device-${first + index}`);

// Un composable vit dans un composant. Ici rien n'est affiché : pas de DOM.
const { createApp } = createRenderer<object, object>({
  createElement: () => ({}), createText: () => ({}), createComment: () => ({}),
  insert: () => {}, remove: () => {}, patchProp: () => {}, setText: () => {}, setElementText: () => {},
  parentNode: () => null, nextSibling: () => null
});

// Le temps passe, et les demandes qui attendaient partent.
const wait = (duration: number) => vi.advanceTimersByTimeAsync(duration);

// Une liste de `total` équipements, branchée sur de vrais composables de Bones. Le test choisit quand le serveur répond.
// Il lit sa liste à ce moment-là : elle a pu changer depuis la demande (`added` équipements de plus en tête, autre `total`).
// Avec `cancellable: false`, le composable est fait par `customGetMany` : il ne peut pas annuler ses requêtes. Une
// recherche trouve `found` lignes. `headers` : les colonnes de la table.
const setup = (total: number, options: Partial<ServerTableOptions> = {}, { cancellable = true, headers = [] as FSDataTableColumn[] } = {}) => {
  const server = { total, added: 0, found: 42 };

  interface Request { respond: () => void; fail: () => void }
  const requests: (Request & { slice: TableSlice, query: TableQuery })[] = [];
  const cancelled: TableSlice[] = [];
  const countRequests: (Request & { criteria: TableCriteria })[] = [];
  const resets = new Set<() => void>();
  const changes = new Set<(event: string, payload: unknown) => void>();

  const service = {
    getMany: (query: TableQuery | null | undefined, controller?: AbortController) => new Promise<Device[]>((resolve, reject) => {
      const { skip, take } = query!;
      const length = () => query!.search ? server.found : server.total;
      let isPending = true;
      const settle = (action: () => void) => {
        isPending = false;
        action();
      };
      requests.push({
        slice: { skip, take },
        query: query!,
        respond: () => settle(() => resolve(Array.from({ length: Math.max(0, Math.min(take, length() - skip)) }, (_, index) => deviceAt(skip + index - server.added)))),
        fail: () => settle(() => reject(new Error("Network error")))
      });
      // Bones annule la demande précédente à chaque appel, même terminée : celle-là n'a plus rien à annuler.
      controller?.signal.addEventListener("abort", () => {
        if (isPending) {
          cancelled.push({ skip, take });
          settle(() => reject(new Error("Canceled")));
        }
      });
    }),
    countMany: (criteria: TableCriteria) => new Promise<number>((resolve, reject) => countRequests.push({
      criteria,
      respond: () => resolve(criteria.search ? server.found : server.total),
      fail: () => reject(new Error("Network error"))
    })),
    subscribe: (event: string, callback: unknown) => {
      if (event === "reset") {
        resets.add(callback as () => void);
      }
      if (event === "all") {
        changes.add(callback as (event: string, payload: unknown) => void);
      }
      return 0;
    },
    unsubscribe: () => {}
  };
  const useDevices = cancellable
    ? ComposableFactory.getMany<Device, Device, TableQuery>(service)
    : ComposableFactory.customGetMany(service, (query: TableQuery) => service.getMany(query));
  const useDevicesCount = ComposableFactory.custom(service.countMany);

  const useDevicesTable = () => {
    const { fetch: countMany } = useDevicesCount();
    return useServerTable(useDevices, countMany, () => headers, options);
  };
  let table: ReturnType<typeof useDevicesTable> | null = null;
  const list = createApp({ setup: () => { table = useDevicesTable(); return () => null; } });
  list.mount({});
  const { items, loading, search, filters, sortBy, groupBy, load, onUpdateRange, onUpdateSearch, onUpdateFilters, onUpdateSortBy, onUpdateGroupBy, selectAll } = table!;

  const slices = () => requests.map(({ slice }) => slice);
  const queries = () => requests.map(({ query }) => query);

  // Le serveur répond à toutes les demandes en cours.
  const respondToAll = async () => {
    [...countRequests, ...requests].forEach(request => request.respond());
    await wait(0);
  };

  // La liste ouverte : ses deux premiers blocs et son total sont arrivés.
  const open = async () => {
    const loaded = load();
    await respondToAll();
    await loaded;
  };

  // La table affiche 20 lignes à partir de `first`.
  const scrollTo = (first: number) => onUpdateRange({ first, end: first + 20 });

  // La table s'arrête à cet endroit, et le serveur répond.
  const stopAt = async (first: number) => {
    scrollTo(first);
    await wait(150);
    await respondToAll();
  };

  const shownIds = (first: number, end: number) => items.value.slice(first, end).map(item => item?.id ?? null);

  return {
    server, requests, countRequests, slices, queries, cancelled, respondToAll, open, scrollTo, stopAt, shownIds,
    items, loading, search, filters, sortBy, groupBy, load, onUpdateRange, onUpdateSearch, onUpdateFilters, onUpdateSortBy,
    onUpdateGroupBy, selectAll,
    reset: () => resets.forEach(callback => callback()), close: () => list.unmount(),
    // Bones prévient les listes ouvertes : une entité modifiée (`update`), ajoutée (`add`) ou retirée (`delete`, son id).
    notify: (event: string, payload: unknown) => changes.forEach(callback => callback(event, payload))
  };
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useServerTable", () => {
  it("opens with the first two blocks in one request and the total in another, and does not wait for the total to show rows", async () => {
    const { items, loading, load, requests, countRequests, slices } = setup(50_000);
    expect(loading.value).toBe(true);

    const loaded = load();
    expect(slices()).toEqual([{ skip: 0, take: 200 }]);
    expect(countRequests).toHaveLength(1);
    expect(loading.value).toBe(true);
    expect(items.value).toEqual([]);

    requests[0].respond();
    await wait(0);
    expect(loading.value).toBe(false);
    expect(items.value).toHaveLength(200);

    countRequests[0].respond();
    await loaded;
    expect(items.value).toHaveLength(50_000);
    expect(items.value[199]).toEqual(deviceAt(199));
    expect(items.value[200]).toBeNull();
  });

  it("gives every row its place as soon as the total is known, even before the first rows", async () => {
    const { items, loading, load, requests, countRequests } = setup(50_000);
    const loaded = load();
    countRequests[0].respond();
    await wait(0);
    expect(loading.value).toBe(false);
    expect(items.value).toHaveLength(50_000);
    expect(items.value[0]).toBeNull();

    requests[0].respond();
    await loaded;
    expect(items.value[0]).toEqual(deviceAt(0));
  });

  it("goes on block by block, down to the end of the list, when the total does not come", async () => {
    const { items, load, scrollTo, stopAt, requests, countRequests, slices } = setup(350);
    const loaded = load();
    countRequests[0].fail();
    requests[0].respond();
    await expect(loaded).rejects.toThrow("Network error");
    expect(items.value).toHaveLength(200);

    await stopAt(120);
    expect(items.value).toHaveLength(300);
    await stopAt(220);
    expect(items.value).toHaveLength(350);
    scrollTo(330);
    expect(slices()).toEqual([{ skip: 0, take: 200 }, { skip: 200, take: 100 }, { skip: 300, take: 100 }]);
  });

  it("believes the end it has seen rather than a total that comes later", async () => {
    const { server, items, load, requests, countRequests } = setup(30);
    const loaded = load();
    requests[0].respond();
    await wait(0);
    expect(items.value).toHaveLength(30);

    server.total = 31;
    countRequests[0].respond();
    await loaded;
    expect(items.value).toHaveLength(30);
  });

  it("asks for the next block a whole block ahead, without waiting", async () => {
    const { items, open, scrollTo, respondToAll, slices } = setup(50_000);
    await open();

    // Rien de plus tant que le deuxième bloc n'est pas affiché.
    scrollTo(80);
    expect(slices()).toHaveLength(1);
    scrollTo(81);
    expect(slices().slice(1)).toEqual([{ skip: 200, take: 100 }]);
    await respondToAll();
    expect(items.value[299]).toEqual(deviceAt(299));
  });

  it("asks in one request for the rows it lands on and the blocks around them", async () => {
    const { open, stopAt, shownIds, slices } = setup(50_000);
    await open();
    await stopAt(25_090);
    expect(slices().slice(1)).toEqual([{ skip: 24_900, take: 400 }]);
    expect(shownIds(24_900, 25_300)).toEqual(idsOf(24_900, 25_300));
    expect(shownIds(24_899, 24_900)).toEqual([null]);
  });

  it("asks for the visible rows first when it needs two requests", async () => {
    const { open, scrollTo, stopAt, respondToAll, slices } = setup(50_000, { maxBlocks: 4 });
    await open();
    // Loin, seul le deuxième bloc reste en mémoire.
    await stopAt(30_000);
    scrollTo(81);
    await wait(150);
    expect(slices().slice(2)).toEqual([{ skip: 0, take: 100 }]);
    await respondToAll();
    expect(slices().slice(3)).toEqual([{ skip: 200, take: 100 }]);
  });

  it("asks only for what is missing around the rows it lands on", async () => {
    const { open, stopAt, slices } = setup(50_000);
    await open();
    await stopAt(25_050);
    await stopAt(25_350);
    expect(slices().slice(1)).toEqual([{ skip: 24_900, take: 300 }, { skip: 25_200, take: 300 }]);
  });

  it("waits for the scroll to pause when it has gone past the received rows, and asks only for where it stopped", async () => {
    const { open, scrollTo, slices } = setup(50_000);
    await open();

    // La barre de défilement, tirée à travers la liste : une autre position toutes les 50 ms.
    for (let first = 1_000; first <= 30_000; first += 1_000) {
      scrollTo(first);
      await wait(50);
    }
    expect(slices()).toHaveLength(1);

    await wait(100);
    expect(slices().slice(1)).toEqual([{ skip: 29_900, take: 300 }]);
  });

  it("asks for nothing when the scroll comes back to the received rows before it pauses", async () => {
    const { open, scrollTo, slices } = setup(50_000);
    await open();
    scrollTo(30_000);
    await wait(100);
    scrollTo(0);
    await wait(1_000);
    expect(slices()).toHaveLength(1);
  });

  it("does not interrupt a request it still needs: what else is missing waits for its response", async () => {
    const { open, scrollTo, respondToAll, shownIds, slices, cancelled } = setup(50_000);
    await open();
    scrollTo(81);

    // Le bloc demandé en avance n'est pas encore arrivé quand on l'atteint.
    scrollTo(210);
    await wait(150);
    expect(slices().slice(1)).toEqual([{ skip: 200, take: 100 }]);
    expect(cancelled).toEqual([]);

    await respondToAll();
    expect(slices().slice(2)).toEqual([{ skip: 300, take: 100 }]);
    await respondToAll();
    expect(shownIds(0, 400)).toEqual(idsOf(0, 400));
  });

  it("replaces a request that only brings the rows around, when the visible ones are missing", async () => {
    const { open, scrollTo, stopAt, shownIds, slices, cancelled } = setup(50_000);
    await open();
    scrollTo(81);

    // Le bloc 2 est demandé en avance, et le défilement s'arrête sur le 3.
    await stopAt(310);
    expect(cancelled).toEqual([{ skip: 200, take: 100 }]);
    expect(slices().slice(2)).toEqual([{ skip: 200, take: 300 }]);
    expect(shownIds(0, 500)).toEqual(idsOf(0, 500));
  });

  it("asks for a block once", async () => {
    const { open, scrollTo, respondToAll, slices } = setup(50_000);
    await open();
    for (let first = 81; first < 100; first++) {
      scrollTo(first);
    }
    await respondToAll();
    scrollTo(100);
    expect(slices()).toHaveLength(2);
  });

  it("asks for no block past the end of the list", async () => {
    const { open, stopAt, slices } = setup(450);
    await open();
    await stopAt(430);
    expect(slices().slice(1)).toEqual([{ skip: 300, take: 200 }]);
  });

  it("asks for nothing when no row is visible, or before the first response", async () => {
    const { open, scrollTo, onUpdateRange, slices } = setup(50_000);
    scrollTo(0);
    await wait(150);
    expect(slices()).toEqual([]);

    await open();
    onUpdateRange({ first: 305, end: 305 });
    await wait(150);
    expect(slices()).toHaveLength(1);
  });

  it("lets Bones cancel the request for the rows it has left, and asks for them again when it comes back", async () => {
    const { open, scrollTo, stopAt, shownIds, slices, cancelled } = setup(50_000);
    await open();
    scrollTo(30_000);
    await wait(150);

    await stopAt(49_980);
    expect(cancelled).toEqual([{ skip: 29_900, take: 300 }]);
    expect(shownIds(49_980, 50_000)).toEqual(idsOf(49_980, 50_000));
    expect(shownIds(30_000, 30_001)).toEqual([null]);

    await stopAt(30_000);
    expect(slices().slice(3)).toEqual([{ skip: 29_900, take: 300 }]);
    expect(shownIds(29_900, 30_200)).toEqual(idsOf(29_900, 30_200));
  });

  it("keeps the rows of a place it has left when nothing else was asked in between", async () => {
    const { open, scrollTo, respondToAll, shownIds, cancelled } = setup(50_000);
    await open();
    scrollTo(30_000);
    await wait(150);
    scrollTo(0);
    await wait(150);
    await respondToAll();
    expect(cancelled).toEqual([]);
    expect(shownIds(30_000, 30_020)).toEqual(idsOf(30_000, 30_020));
  });

  it("ignores the rows of a request it has replaced, even when the composable cannot cancel it", async () => {
    const { open, scrollTo, stopAt, requests, respondToAll, shownIds } = setup(50_000, {}, { cancellable: false });
    await open();
    scrollTo(30_000);
    await wait(150);
    scrollTo(49_980);
    await wait(150);

    // La plus récente répond d'abord, pendant que l'autre court encore : ses lignes seront redemandées, mais pas avant
    // que le composable ait fini.
    requests[2].respond();
    await wait(0);
    expect(requests).toHaveLength(3);
    requests[1].respond();
    await wait(0);
    expect(requests).toHaveLength(4);
    await respondToAll();
    expect(shownIds(49_800, 50_000)).toEqual(idsOf(49_800, 50_000));
    expect(shownIds(29_900, 29_901)).toEqual([null]);
    await stopAt(49_000);
    expect(shownIds(48_900, 49_200)).toEqual(idsOf(48_900, 49_200));
  });

  it("puts the rows at their place when the composable starts its request again by itself (a reset)", async () => {
    const { open, scrollTo, stopAt, respondToAll, shownIds, reset } = setup(50_000);
    await open();
    await stopAt(10_000);

    scrollTo(30_000);
    await wait(150);
    reset();
    await wait(0);
    await respondToAll();
    await respondToAll();
    expect(shownIds(29_900, 30_200)).toEqual(idsOf(29_900, 30_200));
    expect(shownIds(9_900, 10_200)).toEqual(idsOf(9_900, 10_200));
  });

  it("after a failure, asks only for the visible rows until the server answers again", async () => {
    const { items, open, scrollTo, stopAt, requests, slices } = setup(50_000);
    await open();
    const failed = scrollTo(81);
    requests[1].fail();
    await expect(failed).rejects.toThrow("Network error");
    expect(items.value[210]).toBeNull();

    // Rien n'est redemandé en avance à chaque ligne qui défile.
    scrollTo(82);
    scrollTo(83);
    expect(slices()).toHaveLength(2);

    // Les lignes visibles, si, et à leur réponse, ce qui manque autour.
    await stopAt(210);
    expect(items.value[210]).toEqual(deviceAt(210));
    expect(slices().slice(2)).toEqual([{ skip: 200, take: 100 }, { skip: 300, take: 100 }]);
  });

  it("still loads the rows it has reached when a request they were waiting for fails", async () => {
    const { open, scrollTo, respondToAll, shownIds, requests, slices } = setup(50_000);
    await open();
    const ahead = scrollTo(181);
    await wait(150);
    expect(slices().slice(1)).toEqual([{ skip: 200, take: 200 }]);
    scrollTo(381);
    await wait(150);

    requests[1].fail();
    await expect(ahead).rejects.toThrow("Network error");
    await wait(0);
    expect(slices().slice(2)).toEqual([{ skip: 300, take: 200 }]);
    // Le serveur répond de nouveau : ce qui manque autour est demandé.
    await respondToAll();
    expect(shownIds(300, 500)).toEqual(idsOf(300, 500));
    expect(slices().slice(3)).toEqual([{ skip: 500, take: 100 }]);
  });

  it("asks ahead again for a block that failed, once the server answers again or the list is loaded again", async () => {
    const { open, load, scrollTo, stopAt, requests, respondToAll, slices } = setup(50_000);
    const failAhead = async () => {
      const failed = scrollTo(81);
      requests[requests.length - 1].fail();
      await expect(failed).rejects.toThrow("Network error");
    };
    await open();
    await failAhead();

    load();
    await respondToAll();
    await failAhead();
    expect(slices().slice(2)).toEqual([{ skip: 0, take: 200 }, { skip: 200, take: 100 }]);

    await stopAt(30_000);
    const asked = slices().length;
    scrollTo(81);
    expect(slices().slice(asked)).toEqual([{ skip: 200, take: 100 }]);
  });

  it("asks for the same first rows when it is loaded again after a failure", async () => {
    const { load, requests, slices } = setup(50_000);
    const failed = load();
    requests[0].fail();
    await expect(failed).rejects.toThrow("Network error");
    load();
    expect(slices()).toEqual([{ skip: 0, take: 200 }, { skip: 0, take: 200 }]);
  });

  it("starts again from the first blocks when it is loaded again, keeps the former list meanwhile, and ignores the former responses", async () => {
    const { server, items, loading, open, load, countRequests, respondToAll, slices, cancelled } = setup(50_000);
    await open();
    load();
    const loaded = load();
    expect(cancelled).toEqual([{ skip: 0, take: 200 }]);
    expect(slices()).toHaveLength(3);
    expect(loading.value).toBe(true);

    // Le total de l'avant-dernière demande arrive après coup. L'ancienne liste reste affichée, telle quelle.
    countRequests[1].respond();
    await wait(0);
    expect(items.value).toHaveLength(50_000);
    expect(items.value[0]).toEqual(deviceAt(0));

    server.total = 300;
    await respondToAll();
    await loaded;
    expect(items.value).toHaveLength(300);
    expect(items.value[0]).toEqual(deviceAt(0));
  });

  it("forgets the rows it was about to ask for when it is loaded again", async () => {
    const { open, load, scrollTo, respondToAll, slices } = setup(50_000);
    await open();
    scrollTo(30_000);
    load();
    await respondToAll();
    await wait(1_000);
    expect(slices()).toEqual([{ skip: 0, take: 200 }, { skip: 0, take: 200 }]);
  });

  it("asks for nothing once the list is closed", async () => {
    const { open, scrollTo, close, respondToAll, slices } = setup(50_000);
    await open();
    scrollTo(30_000);
    close();
    await wait(1_000);
    expect(slices()).toHaveLength(1);

    const other = setup(50_000);
    await other.open();
    other.scrollTo(81);
    other.scrollTo(210);
    await wait(150);
    other.close();
    await other.respondToAll();
    await respondToAll();
    expect(other.slices()).toHaveLength(2);
  });

  it("keeps 20 blocks in memory, the closest to the visible rows", async () => {
    const { items, open, stopAt, slices } = setup(50_000);
    await open();
    for (let first = 0; first <= 3_000; first += 100) {
      await stopAt(first);
    }
    // Les blocs 12 à 31 : celui d'après les lignes visibles, et les 19 d'avant.
    expect(items.value.filter(item => item != null)).toHaveLength(2_000);
    expect(items.value[1_199]).toBeNull();
    expect(items.value[1_200]).toEqual(deviceAt(1_200));
    expect(items.value[3_199]).toEqual(deviceAt(3_199));

    // Les premières lignes sont redemandées quand on y revient.
    const asked = slices().length;
    await stopAt(0);
    expect(slices().slice(asked)).toEqual([{ skip: 0, take: 200 }]);
  });

  it("never forgets the visible rows nor the blocks around them, even with a lower limit", async () => {
    const { open, scrollTo, stopAt, shownIds, slices } = setup(50_000, { maxBlocks: 1 });
    await open();
    await stopAt(30_000);
    expect(shownIds(29_900, 30_200)).toEqual(idsOf(29_900, 30_200));

    scrollTo(30_001);
    await wait(150);
    expect(slices()).toHaveLength(2);
  });

  it("shows once a row received twice, because the list changed on the server in between", async () => {
    const { server, items, open, scrollTo, stopAt, respondToAll, shownIds, slices } = setup(50_000);
    await open();

    // Cinq équipements de plus en tête de liste : le bloc suivant commence par les cinq derniers du deuxième.
    server.added = 5;
    await stopAt(81);
    expect(shownIds(0, 295)).toEqual(idsOf(0, 295));
    expect(items.value).toHaveLength(49_995);

    // Les lignes ont remonté de cinq places : celle de la place 295 est la première du quatrième bloc.
    await stopAt(181);
    scrollTo(275);
    expect(slices()).toHaveLength(3);
    scrollTo(276);
    expect(slices().slice(3)).toEqual([{ skip: 400, take: 100 }]);
    await respondToAll();
    expect(shownIds(0, 495)).toEqual(idsOf(0, 495));
  });

  it("keeps the rows at their place when the blocks above them are forgotten", async () => {
    const { server, items, open, stopAt } = setup(50_000, { maxBlocks: 3 });
    await open();
    server.added = 5;
    for (let first = 0; first <= 1_000; first += 50) {
      await stopAt(first);
    }
    expect(items.value[0]).toBeNull();
    expect(items.value[1_000]).toEqual(deviceAt(1_000));
    expect(items.value).toHaveLength(49_995);
  });

  it("ends the list where the server ends it, when it has become shorter", async () => {
    const { server, items, open, stopAt, shownIds } = setup(50_000);
    await open();
    server.total = 49_990;
    await stopAt(49_980);
    expect(items.value).toHaveLength(49_990);
    expect(shownIds(49_980, 49_990)).toEqual(idsOf(49_980, 49_990));
  });

  it("drops the rows it still had past the new end of the list", async () => {
    const { server, items, open, stopAt } = setup(50_000);
    await open();
    await stopAt(30_000);
    server.total = 20_050;
    await stopAt(20_010);
    expect(items.value).toHaveLength(20_050);
  });

  it("takes the block size and the delay it is given", async () => {
    const { open, scrollTo, slices } = setup(1_000, { blockSize: 50, scrollDebounce: 400 });
    await open();
    scrollTo(410);
    await wait(399);
    expect(slices()).toEqual([{ skip: 0, take: 100 }]);
    await wait(1);
    expect(slices().slice(1)).toEqual([{ skip: 350, take: 150 }]);
  });

  it("gives an empty table when nothing matches", async () => {
    const { items, loading, open } = setup(0);
    await open();
    expect(loading.value).toBe(false);
    expect(items.value).toEqual([]);
  });

  it("does not make the entities reactive", async () => {
    const { items, open } = setup(10);
    await open();
    expect(isReactive(items.value[0])).toBe(false);
  });
});

describe("useServerTable: search, filters and sort", () => {
  const model: FSDataTableColumn = {
    text: "Model", value: "modelLabel", index: 0, hidden: false, filterable: true,
    fixedFilters: [{ value: "m1", text: "Model 1" }, { value: "m2", text: "Model 2" }]
  };
  // La liste traduit le filtre de la colonne en filtre de l'API.
  const toFilters = ({ modelLabel }: Record<string, unknown[]>) => ({ modelsIds: modelLabel ?? null });
  const keeping = (value: string) => ({ modelLabel: model.fixedFilters!.map(option => ({ ...option, checked: option.value === value })) });

  const last = <T>(list: T[]): T => list[list.length - 1];

  it("gives the table the values of the filters that the list provides, and the ones the user checked", async () => {
    const { filters, open, onUpdateFilters } = setup(50_000, { toFilters }, { headers: [model] });
    expect(filters.value).toEqual({ modelLabel: [{ value: "m1", text: "Model 1", checked: false }, { value: "m2", text: "Model 2", checked: false }] });

    await open();
    onUpdateFilters(keeping("m1"));
    expect(filters.value.modelLabel.map(({ checked }) => checked)).toEqual([true, false]);
  });

  it("asks for the first rows of the new sort, keeps the former list until they arrive, and does not count again", async () => {
    const { items, loading, sortBy, open, stopAt, respondToAll, onUpdateSortBy, queries, countRequests, shownIds } = setup(50_000);
    await open();
    await stopAt(25_000);
    const counted = countRequests.length;

    const sorted = onUpdateSortBy({ key: "label", order: "desc" });
    expect(sortBy.value).toEqual({ key: "label", order: "desc" });
    expect(last(queries())).toEqual({ search: null, sortBy: ["label"], sortDesc: [true], skip: 0, take: 200 });
    expect(countRequests).toHaveLength(counted);
    expect(loading.value).toBe(true);
    expect(shownIds(25_000, 25_002)).toEqual(idsOf(25_000, 25_002));

    await respondToAll();
    await sorted;
    expect(loading.value).toBe(false);
    expect(items.value).toHaveLength(50_000);
    expect(shownIds(0, 2)).toEqual(idsOf(0, 2));
    expect(shownIds(25_000, 25_002)).toEqual([null, null]);
  });

  it("sends a search once typing pauses for a second, and keeps the former list, not loading, while it waits", async () => {
    const { items, loading, search, open, respondToAll, onUpdateSearch, queries, countRequests } = setup(50_000);
    await open();
    const before = queries().length;

    onUpdateSearch("Dev");
    expect(search.value).toBe("Dev");
    expect(items.value).toHaveLength(50_000);
    expect(loading.value).toBe(false);
    await wait(500);
    const searched = onUpdateSearch("Device 12");
    await wait(999);
    expect(queries()).toHaveLength(before);

    await wait(1);
    expect(queries().slice(before)).toEqual([{ search: "Device 12", sortBy: null, sortDesc: null, skip: 0, take: 200 }]);
    expect(last(countRequests).criteria).toEqual({ search: "Device 12" });
    expect(loading.value).toBe(true);
    expect(items.value).toHaveLength(50_000);

    await respondToAll();
    await searched;
    expect(loading.value).toBe(false);
    expect(items.value).toHaveLength(42);
  });

  it("sends nothing when the search comes back to the one loaded before the pause", async () => {
    const { open, onUpdateSearch, queries } = setup(50_000);
    await open();
    const before = queries().length;

    onUpdateSearch("Dev");
    onUpdateSearch(null);
    await wait(2000);
    expect(queries()).toHaveLength(before);
  });

  it("shows the new list, without the former one, when its first rows fail", async () => {
    const { items, loading, open, requests, onUpdateSortBy, onUpdateSearch } = setup(50_000);
    await open();

    const sorted = onUpdateSortBy({ key: "label", order: "asc" });
    last(requests).fail();
    await expect(sorted).rejects.toThrow("Network error");
    // Le tri garde le nombre de lignes : leurs places restent, vides, et seront redemandées au défilement.
    expect(loading.value).toBe(false);
    expect(items.value).toHaveLength(50_000);
    expect(items.value[0]).toBeNull();

    const searched = onUpdateSearch("Device 12");
    await wait(1000);
    last(requests).fail();
    await expect(searched).rejects.toThrow("Network error");
    // Le nombre de lignes de la recherche n'est pas encore arrivé : la liste attend toujours sa première réponse.
    expect(items.value).toEqual([]);
    expect(loading.value).toBe(true);
  });

  it("ignores the number of rows of the former list when it arrives after the search is sent", async () => {
    const { items, load, requests, countRequests, onUpdateSearch } = setup(50_000);
    load();
    requests[0].respond();
    await wait(0);
    expect(items.value).toHaveLength(200);

    const searched = onUpdateSearch("Device 12");
    await wait(1000);
    countRequests[0].respond();
    await wait(0);
    expect(items.value).toHaveLength(200);

    requests[1].respond();
    countRequests[1].respond();
    await searched;
    expect(items.value).toHaveLength(42);
  });

  it("sends no search once the list is closed, even one that waited for its pause", async () => {
    const { open, close, onUpdateSearch, queries } = setup(50_000);
    await open();
    const before = queries().length;

    onUpdateSearch("Device 12");
    close();
    await wait(2000);
    expect(queries()).toHaveLength(before);
  });

  it("ignores the rows and the number of rows that arrive for the former search", async () => {
    const { items, load, requests, countRequests, onUpdateSearch } = setup(50_000, {}, { cancellable: false });
    load();
    const searched = onUpdateSearch("Device 12");
    await wait(1000);
    expect(requests).toHaveLength(2);

    requests[0].respond();
    countRequests[0].respond();
    await wait(0);
    expect(items.value).toEqual([]);

    requests[1].respond();
    countRequests[1].respond();
    await searched;
    expect(items.value).toHaveLength(42);
  });

  it("sends at once a sort chosen while a search waits for its pause, with the search", async () => {
    const { open, onUpdateSearch, onUpdateSortBy, queries } = setup(50_000);
    await open();
    const before = queries().length;

    onUpdateSearch("Device 12");
    onUpdateSortBy({ key: "label", order: "asc" });
    await wait(2000);
    expect(queries().slice(before)).toEqual([{ search: "Device 12", sortBy: ["label"], sortDesc: [false], skip: 0, take: 200 }]);
  });

  it("sends the filters of the API that the list builds from the column filters, with the rows and with their number", async () => {
    const { open, onUpdateFilters, queries, countRequests } = setup(50_000, { toFilters }, { headers: [model] });
    await open();
    expect(last(queries())).toEqual({ modelsIds: null, search: null, sortBy: null, sortDesc: null, skip: 0, take: 200 });

    onUpdateFilters(keeping("m1"));
    expect(last(queries())).toEqual({ modelsIds: ["m1"], search: null, sortBy: null, sortDesc: null, skip: 0, take: 200 });
    expect(last(countRequests).criteria).toEqual({ modelsIds: ["m1"], search: null });
  });

  it("asks for nothing when the filters or the sort come back unchanged", async () => {
    const { open, filters, onUpdateFilters, onUpdateSortBy, queries } = setup(50_000, { toFilters }, { headers: [model] });
    await open();
    const before = queries().length;

    await onUpdateFilters(filters.value);
    await onUpdateSortBy(null);
    expect(queries()).toHaveLength(before);
  });

  it("sends the search of the parent until the user types one", async () => {
    const { open, respondToAll, onUpdateSearch, queries, countRequests } = setup(50_000, { toFilters: () => ({ search: "Room" }) });
    await open();
    expect(last(queries()).search).toBe("Room");
    expect(last(countRequests).criteria).toEqual({ search: "Room" });

    const searched = onUpdateSearch("Device 12");
    await wait(1000);
    await respondToAll();
    await searched;
    expect(last(queries()).search).toBe("Device 12");
    expect(last(countRequests).criteria).toEqual({ search: "Device 12" });
  });

  it("keeps the search, the filters and the sort for the next blocks", async () => {
    const { open, stopAt, respondToAll, onUpdateFilters, onUpdateSortBy, queries } = setup(50_000, { toFilters }, { headers: [model] });
    await open();
    const filtered = onUpdateFilters(keeping("m2"));
    await respondToAll();
    await filtered;
    const sorted = onUpdateSortBy({ key: "modelLabel", order: "desc" });
    await respondToAll();
    await sorted;

    await stopAt(1_000);
    expect(last(queries())).toEqual({ modelsIds: ["m2"], search: null, sortBy: ["modelLabel"], sortDesc: [true], skip: 900, take: 300 });
  });
});

describe("useServerTable: select all", () => {
  it("asks first for the rows it lacks, in one request, then gives the ids of every row", async () => {
    const { open, slices, respondToAll, selectAll } = setup(500);
    await open();
    expect(slices()).toEqual([{ skip: 0, take: 200 }]);

    const selected = selectAll();
    expect(slices()).toEqual([{ skip: 0, take: 200 }, { skip: 200, take: 300 }]);
    await respondToAll();
    await expect(selected).resolves.toEqual(idsOf(0, 500));
  });

  it("asks for nothing when every row is already received", async () => {
    const { open, slices, selectAll } = setup(150);
    await open();

    await expect(selectAll()).resolves.toEqual(idsOf(0, 150));
    expect(slices()).toHaveLength(1);
  });

  it("refuses a list of more than 500 rows, and asks for nothing", async () => {
    const { open, slices, selectAll } = setup(501);
    await open();

    await expect(selectAll()).rejects.toThrow("500");
    expect(slices()).toHaveLength(1);
  });

  it("is not interrupted by a scroll", async () => {
    const { open, slices, cancelled, scrollTo, respondToAll, selectAll } = setup(300);
    await open();

    const selected = selectAll();
    scrollTo(0);
    await wait(150);
    await respondToAll();
    await expect(selected).resolves.toEqual(idsOf(0, 300));
    expect(slices()).toEqual([{ skip: 0, take: 200 }, { skip: 200, take: 100 }]);
    expect(cancelled).toEqual([]);
  });

  it("selects the list shown when it was asked: a sort chosen meanwhile waits for it", async () => {
    const { open, queries, requests, respondToAll, onUpdateSortBy, selectAll } = setup(300);
    await open();

    const selected = selectAll();
    const sorted = onUpdateSortBy({ key: "label", order: "asc" });
    await wait(0);
    expect(requests).toHaveLength(2);

    await respondToAll();
    await expect(selected).resolves.toEqual(idsOf(0, 300));
    expect(queries().at(-1)).toMatchObject({ sortBy: ["label"], sortDesc: [false], skip: 0 });
    await respondToAll();
    await sorted;
  });

  it("lets a sort chosen meanwhile go out when its rows fail", async () => {
    const { open, requests, queries, respondToAll, onUpdateSortBy, selectAll } = setup(300);
    await open();

    const selected = selectAll();
    const sorted = onUpdateSortBy({ key: "label", order: "asc" });
    requests[1].fail();
    await expect(selected).rejects.toThrow("Network error");
    await wait(0);
    expect(queries().at(-1)).toMatchObject({ sortBy: ["label"], skip: 0 });
    await respondToAll();
    await sorted;
  });

  it("fails when its rows fail, and lets the list load again", async () => {
    const { open, requests, queries, respondToAll, onUpdateSortBy, selectAll } = setup(300);
    await open();

    const selected = selectAll();
    requests[1].fail();
    await expect(selected).rejects.toThrow("Network error");

    const sorted = onUpdateSortBy({ key: "label", order: "asc" });
    await wait(0);
    expect(queries().at(-1)).toMatchObject({ sortBy: ["label"], skip: 0 });
    await respondToAll();
    await sorted;
  });
});

describe("useServerTable: notifications", () => {
  it("replaces an updated entity in its block, without a request, and leaves the other blocks unchanged", async () => {
    const { open, stopAt, notify, items, shownIds, requests } = setup(50_000);
    await open();
    await stopAt(5_000);
    const sent = requests.length;

    const renamed = { id: "device-10", label: "renamed" };
    notify("update", renamed);

    expect(items.value[10]).toBe(renamed);
    expect(shownIds(9, 12)).toEqual(idsOf(9, 12));
    expect(shownIds(5_000, 5_020)).toEqual(idsOf(5_000, 5_020));
    expect(items.value).toHaveLength(50_000);
    expect(requests).toHaveLength(sent);
  });

  it("removes a deleted entity, and the next rows move up one place", async () => {
    const { open, stopAt, notify, items, shownIds, requests } = setup(50_000);
    await open();
    await stopAt(5_000);
    const sent = requests.length;

    notify("delete", "device-10");

    expect(shownIds(9, 12)).toEqual(["device-9", "device-11", "device-12"]);
    expect(shownIds(4_999, 5_001)).toEqual(["device-5000", "device-5001"]);
    expect(items.value).toHaveLength(49_999);
    expect(requests).toHaveLength(sent);
  });

  it("asks for the rows of the server after a deleted entity", async () => {
    const { open, notify, stopAt, slices } = setup(50_000);
    await open();
    notify("delete", "device-10");

    // Les lignes affichées de 290 à 309 sont celles du serveur de 291 à 310 : la dernière est dans le quatrième bloc, qui
    // est demandé avec le troisième et celui d'après. Sans la ligne retirée, ce serait le troisième et le quatrième.
    await stopAt(290);

    expect(slices().at(-1)).toEqual({ skip: 200, take: 300 });
  });

  it("shows an added entity once, after the rows its instance received, and an updated one that no block received", async () => {
    const { open, stopAt, notify, items, shownIds } = setup(50_000);
    await open();
    await stopAt(5_000);

    notify("add", { id: "device-new" });
    notify("update", { id: "device-30000" });

    expect(items.value).toHaveLength(50_002);
    expect(shownIds(199, 202)).toEqual(["device-199", "device-new", "device-30000"]);
    expect(items.value.filter(item => item?.id === "device-new")).toHaveLength(1);
  });

  it("sorts the received rows in the order of the server: an added entity takes its rank among them", async () => {
    const { open, notify, respondToAll, onUpdateSortBy, shownIds } = setup(50_000);
    await open();
    const sorted = onUpdateSortBy({ key: "id", order: "asc" });
    await respondToAll();
    await sorted;

    notify("add", { id: "device-5a" });

    expect(shownIds(4, 8)).toEqual(["device-4", "device-5", "device-5a", "device-6"]);
  });

  it("moves an updated entity to its rank among the received rows", async () => {
    const { open, notify, respondToAll, onUpdateSortBy, shownIds } = setup(50_000);
    await open();
    const sorted = onUpdateSortBy({ key: "label", order: "asc" });
    await respondToAll();
    await sorted;

    // Les autres équipements n'ont pas de libellé : une valeur vide se range après les autres.
    notify("update", { id: "device-3", label: "Anato" });

    expect(shownIds(0, 5)).toEqual(["device-3", "device-0", "device-1", "device-2", "device-4"]);
  });

  it("keeps a block of an instance that answered before, when another one loads", async () => {
    const { open, stopAt, notify, items } = setup(50_000);
    await open();
    await stopAt(5_000);
    await stopAt(20_000);

    notify("delete", "device-5005");

    expect(items.value[5_005]?.id).toBe("device-5006");
  });
});

describe("useServerTable: configuration and groups", () => {
  it("sends nothing before load, then sends the sort chosen before it with the first request", async () => {
    const { requests, countRequests, load, onUpdateSortBy, queries } = setup(50_000);
    await onUpdateSortBy({ key: "label", order: "desc" });
    expect(requests).toHaveLength(0);
    expect(countRequests).toHaveLength(0);

    load();
    expect(queries()).toEqual([{ search: null, sortBy: ["label"], sortDesc: [true], skip: 0, take: 200 }]);
  });

  it("sorts by the group first, then by the sort of the user, and does not count again", async () => {
    const { open, respondToAll, onUpdateGroupBy, onUpdateSortBy, groupBy, queries, countRequests } = setup(50_000);
    await open();
    const counted = countRequests.length;

    const grouped = onUpdateGroupBy({ key: "modelLabel", order: null });
    expect(groupBy.value).toEqual({ key: "modelLabel", order: null });
    expect(queries().at(-1)).toEqual({ search: null, sortBy: ["modelLabel"], sortDesc: [false], skip: 0, take: 200 });
    await respondToAll();
    await grouped;

    const sorted = onUpdateSortBy({ key: "label", order: "desc" });
    expect(queries().at(-1)).toEqual({ search: null, sortBy: ["modelLabel", "label"], sortDesc: [false, true], skip: 0, take: 200 });
    await respondToAll();
    await sorted;
    expect(countRequests).toHaveLength(counted);
  });

  it("ranks an updated entity by its group, then by the sort of the user", async () => {
    const { open, notify, respondToAll, onUpdateGroupBy, onUpdateSortBy, shownIds } = setup(50_000);
    await open();
    const grouped = onUpdateGroupBy({ key: "group", order: "desc" });
    await respondToAll();
    await grouped;
    const sorted = onUpdateSortBy({ key: "id", order: "asc" });
    await respondToAll();
    await sorted;

    // Les autres équipements n'ont pas de groupe : une valeur vide se range en premier dans l'ordre décroissant.
    notify("update", { id: "device-2", group: "B" });
    notify("update", { id: "device-1", group: "A" });
    notify("update", { id: "device-0", group: "B" });

    expect(shownIds(197, 200)).toEqual(["device-0", "device-2", "device-1"]);
  });
});
