import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { effectScope, isReactive } from "vue";

import { useServerTable, type ServerTableOptions, type TableBlock, type TableBlockQuery } from "../../src/shared/foundation-shared-components/composables/useServerTable";

interface Device { id: string }

const deviceAt = (index: number): Device => ({ id: `device-${index}` });

// Un serveur de `total` équipements, dont le test choisit quand chaque demande reçoit sa réponse.
const setup = (total: number, options: Partial<ServerTableOptions> = {}) => {
  const requests: { query: TableBlockQuery; respond: () => void; fail: () => void }[] = [];
  const getBlock = (query: TableBlockQuery) => new Promise<TableBlock<Device>>((resolve, reject) => {
    const length = Math.max(0, Math.min(query.take, total - query.skip));
    requests.push({
      query,
      respond: () => resolve({
        items: Array.from({ length }, (_, index) => deviceAt(query.skip + index)),
        total: query.count ? total : null
      }),
      fail: () => reject(new Error("Network error"))
    });
  });

  // La liste qui utilise le composable : `close` la démonte.
  const list = effectScope();
  const table = list.run(() => useServerTable(getBlock, options))!;

  const skips = () => requests.map(request => request.query.skip);

  // La liste ouverte : son premier bloc est arrivé.
  const open = async () => {
    const loaded = table.load();
    requests[0].respond();
    await loaded;
  };

  // La table affiche 20 lignes à partir de `first`.
  const scrollTo = (first: number) => table.onUpdateRange({ first, end: first + 20 });

  return { requests, skips, open, scrollTo, close: () => list.stop(), ...table };
};

// Le temps passe, et les demandes qui attendaient partent.
const wait = (duration: number) => vi.advanceTimersByTimeAsync(duration);

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useServerTable", () => {
  it("opens with the first block and the total", async () => {
    const { items, loading, load, requests } = setup(50_000);
    expect(loading.value).toBe(true);

    const loaded = load();
    expect(requests.map(request => request.query)).toEqual([{ skip: 0, take: 100, count: true }]);
    expect(loading.value).toBe(true);
    expect(items.value).toEqual([]);

    requests[0].respond();
    await loaded;
    expect(loading.value).toBe(false);
    expect(items.value).toHaveLength(50_000);
    expect(items.value[99]).toEqual(deviceAt(99));
    expect(items.value[100]).toBeNull();
  });

  it("asks for the next block a whole block ahead, without waiting", async () => {
    const { items, open, scrollTo, requests, skips } = setup(50_000);
    await open();

    // Les premières lignes sont affichées : le bloc suivant part déjà.
    const loaded = scrollTo(0);
    expect(requests[1].query).toEqual({ skip: 100, take: 100, count: false });
    requests[1].respond();
    await loaded;
    expect(items.value[199]).toEqual(deviceAt(199));

    // Rien de plus tant que le deuxième bloc n'est pas affiché.
    scrollTo(80);
    expect(skips()).toEqual([0, 100]);
    scrollTo(81);
    expect(skips()).toEqual([0, 100, 200]);
  });

  it("asks for the visible rows first, then for the blocks around them", async () => {
    const { items, open, scrollTo, requests, skips } = setup(50_000);
    await open();

    const loaded = scrollTo(25_090);
    await wait(150);
    expect(skips()).toEqual([0, 25_000, 25_100, 25_200, 24_900]);
    expect(items.value[25_090]).toBeNull();

    requests.slice(1).forEach(request => request.respond());
    await loaded;
    expect(items.value[25_090]).toEqual(deviceAt(25_090));
    expect(items.value[24_899]).toBeNull();
  });

  it("waits for the scroll to pause when it has gone past the received rows, and asks only for where it stopped", async () => {
    const { open, scrollTo, skips } = setup(50_000);
    await open();

    // La barre de défilement, tirée à travers la liste : une autre position toutes les 50 ms.
    for (let first = 1_000; first <= 30_000; first += 1_000) {
      scrollTo(first);
      await wait(50);
    }
    expect(skips()).toEqual([0]);

    await wait(100);
    expect(skips()).toEqual([0, 30_000, 30_100, 29_900]);
  });

  it("asks for nothing when the scroll comes back to the received rows before it pauses", async () => {
    const { open, scrollTo, requests, skips } = setup(50_000);
    await open();
    const loaded = scrollTo(0);
    requests[1].respond();
    await loaded;

    scrollTo(30_000);
    await wait(100);
    scrollTo(0);
    await wait(1_000);
    expect(skips()).toEqual([0, 100]);
  });

  it("asks for a block once", async () => {
    const { open, scrollTo, requests, skips } = setup(50_000);
    await open();

    scrollTo(0);
    scrollTo(1);
    expect(skips()).toEqual([0, 100]);

    // Le bloc demandé en avance n'est pas encore reçu quand on l'atteint : il n'est pas redemandé.
    const reached = scrollTo(110);
    await wait(150);
    expect(skips()).toEqual([0, 100, 200]);
    requests.slice(1).forEach(request => request.respond());
    await reached;
    scrollTo(120);
    expect(skips()).toEqual([0, 100, 200]);
  });

  it("asks for no block past the end of the list", async () => {
    const { open, scrollTo, skips } = setup(250);
    await open();
    scrollTo(230);
    await wait(150);
    expect(skips()).toEqual([0, 200, 100]);
  });

  it("asks for nothing when no row is visible, or before the total is known", async () => {
    const { open, scrollTo, onUpdateRange, skips } = setup(50_000);
    scrollTo(0);
    await wait(150);
    expect(skips()).toEqual([]);

    await open();
    onUpdateRange({ first: 305, end: 305 });
    await wait(150);
    expect(skips()).toEqual([0]);
  });

  it("asks again for a block whose request failed, but only when its rows are visible", async () => {
    const { items, open, scrollTo, requests, skips } = setup(50_000);
    await open();

    const failed = scrollTo(0);
    requests[1].fail();
    await expect(failed).rejects.toThrow("Network error");
    expect(items.value[110]).toBeNull();

    // Demandé en avance, il ne repart pas à chaque ligne qui défile.
    scrollTo(1);
    scrollTo(2);
    expect(skips()).toEqual([0, 100]);

    const loaded = scrollTo(110);
    await wait(150);
    expect(skips()).toEqual([0, 100, 100, 200]);
    requests.slice(2).forEach(request => request.respond());
    await loaded;
    expect(items.value[110]).toEqual(deviceAt(110));
  });

  it("starts again from the first block when it is loaded again, and ignores the responses to the former requests", async () => {
    const { items, loading, open, load, scrollTo, requests } = setup(50_000);
    await open();
    const former = scrollTo(0);

    const loaded = load();
    expect(loading.value).toBe(true);
    expect(requests[2].query).toEqual({ skip: 0, take: 100, count: true });

    requests[1].respond();
    await former;
    expect(items.value).toEqual([]);

    requests[2].respond();
    await loaded;
    expect(items.value[0]).toEqual(deviceAt(0));
    expect(items.value[110]).toBeNull();
  });

  it("forgets the rows it was about to ask for when it is loaded again", async () => {
    const { open, load, scrollTo, requests, skips } = setup(50_000);
    await open();
    scrollTo(30_000);

    const loaded = load();
    requests[1].respond();
    await loaded;
    await wait(1_000);
    expect(skips()).toEqual([0, 0]);
  });

  it("asks for nothing once the list is closed", async () => {
    const { open, scrollTo, close, skips } = setup(50_000);
    await open();
    scrollTo(30_000);
    close();
    await wait(1_000);
    expect(skips()).toEqual([0]);
  });

  it("takes the block size and the delay it is given, and a last block that is not full", async () => {
    const { items, open, scrollTo, requests } = setup(130, { blockSize: 50, scrollDebounce: 400 });
    await open();

    const loaded = scrollTo(110);
    await wait(399);
    expect(requests).toHaveLength(1);
    await wait(1);
    expect(requests.map(request => request.query)).toEqual([
      { skip: 0, take: 50, count: true },
      { skip: 100, take: 50, count: false },
      { skip: 50, take: 50, count: false }
    ]);

    requests.slice(1).forEach(request => request.respond());
    await loaded;
    expect(items.value).toHaveLength(130);
    expect(items.value[129]).toEqual(deviceAt(129));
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
