import { describe, expect, it } from "vitest";
import { nextTick, ref, shallowRef } from "vue";

import { useClientTable } from "../../src/shared/foundation-shared-components/composables/useClientTable";

interface Device { id: string }

// Ce que `getMany` donne à une liste : les entités, et s'il attend une réponse.
const setup = () => {
  const entities = shallowRef<Device[]>([]);
  const fetching = ref(false);
  const respond = async (devices: Device[]) => {
    entities.value = devices;
    fetching.value = false;
    await nextTick();
  };
  return { fetching, respond, ...useClientTable(entities, fetching) };
};

describe("useClientTable", () => {
  it("is loading until the first response, even before the request is sent", async () => {
    const { loading, fetching, respond } = setup();
    expect(loading.value).toBe(true);

    fetching.value = true;
    await nextTick();
    expect(loading.value).toBe(true);

    await respond([]);
    expect(loading.value).toBe(false);
  });

  it("notices a response that arrives before the next render", () => {
    const { loading, fetching } = setup();
    fetching.value = true;
    fetching.value = false;
    expect(loading.value).toBe(false);
  });

  it("gives the table every entity", async () => {
    const { items, fetching, respond } = setup();
    fetching.value = true;
    await nextTick();
    await respond([{ id: "a" }, { id: "b" }]);
    expect(items.value).toEqual([{ id: "a" }, { id: "b" }]);
  });

  it("is loading again during a new request", async () => {
    const { loading, fetching, respond } = setup();
    fetching.value = true;
    await nextTick();
    await respond([{ id: "a" }]);

    fetching.value = true;
    expect(loading.value).toBe(true);
  });
});
