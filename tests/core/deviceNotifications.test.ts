import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Ref } from "vue";

import type { CreateDeviceOrganisationDTO, CreateGroupDTO, DeviceConnectivityDetailsDTO, DeviceExplorerElementInfosDTO, DeviceOrganisationDetailsDTO, DeviceStatusDetailsDTO, GroupDetailsDTO, UpdateDeviceOrganisationDTO } from "@dative-gpi/foundation-core-domain/models";
import { ConnectivityStatus, DeviceExplorerElementType } from "@dative-gpi/foundation-shared-domain/enums";
import { HUBS } from "@dative-gpi/foundation-shared-services/config";

// Le hub SignalR, sans réseau : `handlers` garde ce que la lib y branche, et les tests l'appellent à la place du serveur.
const hub = vi.hoisted(() => ({ handlers: new Map<string, (payload: object) => void>() }));

vi.mock("@microsoft/signalr", () => {
  class HubConnectionBuilder {
    withUrl() { return this; }
    configureLogging() { return this; }
    withAutomaticReconnect() { return this; }
    build() {
      return {
        state: "Disconnected",
        on: (name: string, handler: (payload: object) => void) => hub.handlers.set(name, handler),
        onreconnected: () => {},
        start: () => Promise.resolve(),
        stop: () => Promise.resolve(),
        invoke: () => Promise.resolve()
      };
    }
  }
  return { HubConnectionBuilder, HubConnectionState: { Connected: "Connected" }, LogLevel: { Warning: 3 } };
});

const DATE = "2026-12-15T08:00:00Z";

const statusDTO = (deviceId: string, value: string): DeviceStatusDetailsDTO => ({
  id: deviceId,
  statuses: [{
    modelStatusId: "temperature",
    statusGroups: [{
      sourceTimestamp: DATE, enqueuedTimestamp: DATE, processedTimestamp: DATE,
      groupByValue: null, value, unit: "°C", label: "", icon: "mdi-thermometer", color: "#33FF33"
    }]
  }]
});

const connectivityDTO = (deviceId: string, status: ConnectivityStatus): DeviceConnectivityDetailsDTO => ({
  id: deviceId, sourceTimestamp: DATE, enqueuedTimestamp: DATE, processedTimestamp: DATE, status, icon: "mdi-wifi", color: "#33FF33"
});

// Un statut et une connectivité portent l'id de l'équipement (`device-1`), pas celui de l'entité de la liste (`1`).
const deviceDTO = (id: string, label = `Pompe ${id}`): DeviceOrganisationDetailsDTO => ({
  id, deviceId: `device-${id}`, label, code: `P${id}`, description: "", imageId: null, tags: ["pompe"], path: [],
  manufacturerId: "manufacturer", manufacturerLabel: "", articleId: "article", articleLabel: "", articleCode: "",
  modelId: "model", modelLabel: "", familyId: "family", familyLabel: "", options: [],
  ownerId: null, ownerLabel: null, organisationId: "dative", managerId: null, managerName: null,
  locationId: null, locationLabel: null, locationAddress: null, locationLatitude: null, locationLongitude: null,
  latitude: null, longitude: null, groupId: null, groupLabel: null, groupIcon: null,
  unrestricted: true, online: 1, meta: {}, modelStatuses: [], alerts: [], worstAlert: null, subgroupings: [],
  status: statusDTO(`device-${id}`, "20"),
  connectivity: connectivityDTO(`device-${id}`, ConnectivityStatus.Connected)
});

const groupDTO = (id: string, parentId: string | null = null): GroupDetailsDTO => ({
  id, organisationId: "dative", parentId, parentIcon: null, parentLabel: null, imageId: null, icon: "mdi-folder", code: `G${id}`, label: `Groupe ${id}`, tags: [], path: [],
  groupsIds: [], deviceOrganisationsIds: [], modelsIds: [], recursiveGroupsIds: [], recursiveDeviceOrganisationsIds: [], recursiveModelsIds: []
});

const deviceElementDTO = (id: string): DeviceExplorerElementInfosDTO => ({
  ...deviceDTO(id), parentId: null, type: DeviceExplorerElementType.DeviceOrganisation
});

const groupElementDTO = (id: string): DeviceExplorerElementInfosDTO => ({
  ...groupDTO(id), type: DeviceExplorerElementType.Group
});

interface WithStatus { status: { statuses: { statusGroups: { value: string }[] }[] } | null }

const valueOf = (entity: WithStatus): string | null => entity.status?.statuses[0].statusGroups[0].value ?? null;

/**
 * Charge les composables, et Vue avec eux, dans un jeu de modules neuf. Avec `shallow`, `ref` y vaut `shallowRef` :
 * la liste n'y est suivie que si elle reçoit un nouveau tableau, quelle que soit la façon dont Bones la range.
 */
const loadLibrary = async (shallow: boolean) => {
  vi.resetModules();
  hub.handlers.clear();
  vi.doMock("vue", async (importOriginal) => {
    const vue = await importOriginal<typeof import("vue")>();
    return shallow ? { ...vue, ref: vue.shallowRef } : vue;
  });

  const vue = await import("vue");
  const { NotifyService, ServiceFactory } = await import("@dative-gpi/bones-ui/core");

  // Posés avant de charger les composables : une ServiceFactory retient ces deux méthodes à sa création.
  const subscribed = vi.spyOn(NotifyService.prototype, "subscribe");
  const unsubscribed = vi.spyOn(NotifyService.prototype, "unsubscribe");

  const services = await import("@dative-gpi/foundation-core-services/composables");
  services.useAppOrganisationId().setAppOrganisationId("dative");

  // Un composable vit dans un composant, et rend ses abonnements à son démontage. Ici rien n'est affiché : pas de DOM.
  const { createApp } = vue.createRenderer<object, object>({
    createElement: () => ({}), createText: () => ({}), createComment: () => ({}),
    insert: () => {}, remove: () => {}, patchProp: () => {}, setText: () => {}, setElementText: () => {},
    parentNode: () => null, nextSibling: () => null
  });
  const mounted = new Set<() => void>();
  const mount = <T>(composable: () => T) => {
    let result: T | null = null;
    const app = createApp({ setup: () => { result = composable(); return () => null; } });
    app.mount({});
    const unmount = () => {
      if (mounted.delete(unmount)) {
        app.unmount();
      }
    };
    mounted.add(unmount);
    return { ...result!, unmount };
  };

  // Le composant d'un formulaire : il modifie ou crée une entité, puis disparaît.
  const inAnotherComponent = async <T>(composable: () => T, action: (composable: T) => Promise<unknown>) => {
    const mountedComposable = mount(composable);
    await action(mountedComposable);
    mountedComposable.unmount();
  };

  return {
    ...services,
    mount,
    inAnotherComponent,
    isReactive: vue.isReactive,
    nextTick: vue.nextTick,
    get: vi.spyOn(ServiceFactory.http, "get"),
    post: vi.spyOn(ServiceFactory.http, "post"),
    subscriptions: () => subscribed.mock.calls.length - unsubscribed.mock.calls.length,
    // Compte les nouvelles valeurs du `ref` de la liste, sans suivre ce qu'elle contient.
    countReplacements: (entities: Ref<unknown[]>) => {
      const onReplaced = vi.fn();
      vue.watch(entities, onReplaced, { flush: "sync" });
      return onReplaced;
    },
    unmountAll: () => mounted.forEach(unmount => unmount())
  };
};

const updatePayload: UpdateDeviceOrganisationDTO = {
  managerId: null, locationId: null, latitude: null, longitude: null, groupId: null, imageId: null, image: null,
  label: "", description: "", tags: [], meta: {}
};

const createPayload: CreateDeviceOrganisationDTO = {
  manufacturerId: "manufacturer", managerId: null, locationId: null, groupId: null, code: "", label: "", description: "", tags: [], meta: {}
};

const createGroupPayload: CreateGroupDTO = { parentId: null, image: null, icon: "", code: "", label: "", tags: [] };

// Les notifications reçues coup sur coup sont appliquées ensemble, après un court délai : le voici passé.
const applyNotifications = () => vi.runOnlyPendingTimers();

const notifyStatus = (deviceId: string, value: string) => hub.handlers.get(HUBS.UPDATE_DEVICE_STATUS)!(statusDTO(deviceId, value));
const notifyConnectivity = (deviceId: string, status: ConnectivityStatus) => hub.handlers.get(HUBS.UPDATE_DEVICE_CONNECTIVITY)!(connectivityDTO(deviceId, status));

beforeEach(() => {
  // La file d'événements de Bones écoute les messages de la fenêtre dès sa création.
  vi.stubGlobal("window", { addEventListener: () => {} });
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe.each([
  { name: "ref", shallow: false },
  { name: "shallowRef", shallow: true }
])("statut et connectivité reçus du hub, liste dans un $name", ({ shallow }) => {
  let library: Awaited<ReturnType<typeof loadLibrary>>;

  beforeEach(async () => {
    library = await loadLibrary(shallow);
  });

  afterEach(() => {
    library.unmountAll();
    vi.restoreAllMocks();
  });

  it.runIf(shallow)("range bien les listes dans un shallowRef", () => {
    expect(library.isReactive(library.mount(library.useDeviceOrganisations).entities.value)).toBe(false);
    expect(library.isReactive(library.mount(library.useDeviceExplorerElements).entities.value)).toBe(false);
  });

  // Un composant quitté avant la réponse du serveur : rien ne doit plus écrire dans sa liste.
  it.each(["useDeviceOrganisations", "useDeviceExplorerElements"] as const)("%s ne suit rien si le composant est démonté pendant le chargement", async (composable) => {
    library.get.mockResolvedValueOnce({ data: [] });
    await library.mount(library.useDeviceOrganisations).getMany();
    await library.nextTick();

    const response = Promise.withResolvers<{ data: DeviceExplorerElementInfosDTO[] }>();
    library.get.mockReturnValueOnce(response.promise);
    const { entities, getMany, unmount } = library.mount<{ entities: Ref<unknown[]>, getMany: () => Promise<unknown> }>(library[composable]);
    const loading = getMany();
    unmount();
    response.resolve({ data: [deviceElementDTO("1")] });
    await loading;
    const loaded = JSON.stringify(entities.value);

    notifyStatus("device-1", "25");
    notifyConnectivity("device-1", ConnectivityStatus.Offline);
    applyNotifications();

    expect(entities.value).toHaveLength(1);
    expect(JSON.stringify(entities.value)).toBe(loaded);
  });

  describe("useDeviceOrganisations", () => {
    const load = async () => {
      library.get.mockResolvedValue({ data: [deviceDTO("1"), deviceDTO("2")] });
      const list = library.mount(library.useDeviceOrganisations);
      await list.getMany();
      await library.nextTick();
      return list;
    };

    it("remplace l'équipement dont le statut change, sans toucher à l'ancien objet ni aux autres", async () => {
      const { entities } = await load();
      const [first, second] = entities.value;
      const onReplaced = library.countReplacements(entities);

      notifyStatus("device-1", "25");
      applyNotifications();

      expect(valueOf(entities.value[0])).toBe("25");
      expect(entities.value[0]).not.toBe(first);
      expect(entities.value[0]).toMatchObject({ id: "1", label: "Pompe 1", connectivity: { status: ConnectivityStatus.Connected } });
      expect(entities.value[0].constructor).toBe(first.constructor);
      expect(valueOf(first)).toBe("20");
      expect(entities.value[1]).toBe(second);
      expect(onReplaced).toHaveBeenCalledTimes(1);
    });

    it("fait de même pour la connectivité", async () => {
      const { entities } = await load();
      const [first, second] = entities.value;

      notifyConnectivity("device-2", ConnectivityStatus.Offline);
      applyNotifications();

      expect(entities.value[1].connectivity.status).toBe(ConnectivityStatus.Offline);
      expect(entities.value[1]).not.toBe(second);
      expect(valueOf(entities.value[1])).toBe("20");
      expect(second.connectivity.status).toBe(ConnectivityStatus.Connected);
      expect(entities.value[0]).toBe(first);
    });

    it("applique ensemble les notifications reçues coup sur coup, la dernière l'emportant", async () => {
      const { entities } = await load();
      const onReplaced = library.countReplacements(entities);

      notifyStatus("device-1", "24");
      notifyStatus("device-2", "30");
      notifyStatus("device-1", "25");
      notifyConnectivity("device-1", ConnectivityStatus.Offline);
      expect(onReplaced).not.toHaveBeenCalled();
      applyNotifications();

      expect(entities.value.map(valueOf)).toEqual(["25", "30"]);
      expect(entities.value[0].connectivity.status).toBe(ConnectivityStatus.Offline);
      expect(onReplaced).toHaveBeenCalledTimes(1);
    });

    it("n'applique plus après le démontage ce qui attendait encore", async () => {
      const { entities, unmount } = await load();

      notifyStatus("device-1", "25");
      unmount();
      applyNotifications();

      expect(valueOf(entities.value[0])).toBe("20");
    });

    it("ne perd pas un statut reçu juste avant la réponse d'un rechargement", async () => {
      const { entities, getMany } = await load();

      notifyStatus("device-1", "25");
      await getMany();
      applyNotifications();

      expect(valueOf(entities.value[0])).toBe("25");
    });

    it("laisse la liste telle quelle quand l'équipement n'y est pas", async () => {
      const { entities } = await load();
      const onReplaced = library.countReplacements(entities);

      notifyStatus("device-3", "25");
      notifyConnectivity("device-3", ConnectivityStatus.Offline);
      applyNotifications();

      expect(onReplaced).not.toHaveBeenCalled();
    });

    it("suit toujours un équipement qu'une modification a remplacé dans la liste", async () => {
      const { entities } = await load();
      library.post.mockResolvedValue({ data: deviceDTO("1", "Pompe renommée") });
      await library.inAnotherComponent(library.useUpdateDeviceOrganisation, ({ update }) => update("1", updatePayload));

      notifyStatus("device-1", "25");
      notifyConnectivity("device-1", ConnectivityStatus.Offline);
      applyNotifications();

      expect(entities.value[0].label).toBe("Pompe renommée");
      expect(valueOf(entities.value[0])).toBe("25");
      expect(entities.value[0].connectivity.status).toBe(ConnectivityStatus.Offline);
    });

    it("suit un équipement ajouté après le chargement", async () => {
      const { entities } = await load();
      library.post.mockResolvedValue({ data: deviceDTO("3") });
      await library.inAnotherComponent(library.useCreateDeviceOrganisation, ({ create }) => create(createPayload));

      notifyStatus("device-3", "25");
      notifyConnectivity("device-3", ConnectivityStatus.Offline);
      applyNotifications();

      expect(entities.value.map(d => d.id)).toEqual(["1", "2", "3"]);
      expect(valueOf(entities.value[2])).toBe("25");
      expect(entities.value[2].connectivity.status).toBe(ConnectivityStatus.Offline);
    });

    // `useUpdateDeviceOrganisation` suit aussi l'objet qu'il renvoie, qui est celui de la liste, et y écrit sur place.
    it("remplace aussi un équipement que le composant qui l'a modifié suit encore", async () => {
      const { entities } = await load();
      library.post.mockResolvedValue({ data: deviceDTO("1", "Pompe renommée") });
      const editor = library.mount(library.useUpdateDeviceOrganisation);
      await editor.update("1", updatePayload);
      const shared = entities.value[0];
      const onReplaced = library.countReplacements(entities);

      notifyStatus("device-1", "25");
      applyNotifications();

      expect(entities.value[0]).not.toBe(shared);
      expect(valueOf(entities.value[0])).toBe("25");
      expect(onReplaced).toHaveBeenCalledTimes(1);
    });

    it("garde deux abonnements pour toute la liste, quel que soit le nombre de chargements, et les rend au démontage", async () => {
      const before = library.subscriptions();
      library.get.mockResolvedValue({ data: [] });
      const { entities, getMany, unmount } = library.mount(library.useDeviceOrganisations);
      await getMany();
      const whenEmpty = library.subscriptions();

      library.get.mockResolvedValue({ data: [deviceDTO("1"), deviceDTO("2")] });
      await getMany();
      await getMany();
      expect(library.subscriptions()).toBe(whenEmpty);

      const onReplaced = library.countReplacements(entities);
      notifyStatus("device-1", "25");
      applyNotifications();
      expect(onReplaced).toHaveBeenCalledTimes(1);

      unmount();
      expect(library.subscriptions()).toBe(before);
    });
  });

  it("useCompleteSubgroupingDeviceOrganisations donne à chaque lien son équipement, à jour", async () => {
    const links = [["a", "2"], ["b", "1"], ["c", "2"]].map(([id, deviceOrganisationId]) => ({ id, groupingId: "sites", subgroupingId: id, deviceOrganisationId }));
    library.get.mockImplementation(url => Promise.resolve({ data: url.includes("subgrouping-device-organisations") ? links : [deviceDTO("1"), deviceDTO("2")] }));
    const { entities, getMany } = library.mount(library.useCompleteSubgroupingDeviceOrganisations);
    await getMany({ groupingsIds: ["sites"] });
    await library.nextTick();

    notifyStatus("device-2", "25");
    applyNotifications();

    expect(entities.value.map(e => [e.subgroupingDeviceOrganisation.id, e.deviceOrganisation.id, valueOf(e.deviceOrganisation)]))
      .toEqual([["a", "2", "25"], ["b", "1", "20"], ["c", "2", "25"]]);
  });

  describe("useDeviceExplorerElements", () => {
    const load = async () => {
      library.get.mockResolvedValue({ data: [groupElementDTO("10"), deviceElementDTO("1"), deviceElementDTO("2")] });
      const explorer = library.mount(library.useDeviceExplorerElements);
      await explorer.getMany({ root: true });
      await library.nextTick();
      return explorer;
    };

    it("remplace l'équipement dont le statut change, et laisse le groupe, qui n'en a pas", async () => {
      const { entities } = await load();
      const [group, first, second] = entities.value;
      const onReplaced = library.countReplacements(entities);

      notifyStatus("device-1", "25");
      applyNotifications();

      expect(valueOf(entities.value[1])).toBe("25");
      expect(entities.value[1]).not.toBe(first);
      expect(entities.value[1].constructor).toBe(first.constructor);
      expect(valueOf(first)).toBe("20");
      expect(entities.value[0]).toBe(group);
      expect(entities.value[0].status).toBeNull();
      expect(entities.value[2]).toBe(second);
      expect(onReplaced).toHaveBeenCalledTimes(1);
    });

    it("fait de même pour la connectivité", async () => {
      const { entities } = await load();
      const [group, , second] = entities.value;

      notifyConnectivity("device-2", ConnectivityStatus.Offline);
      applyNotifications();

      expect(entities.value[2].connectivity?.status).toBe(ConnectivityStatus.Offline);
      expect(second.connectivity?.status).toBe(ConnectivityStatus.Connected);
      expect(entities.value[0]).toBe(group);
      expect(entities.value[0].connectivity).toBeNull();
    });

    it("suit un équipement modifié ou ajouté après le chargement", async () => {
      const { entities } = await load();
      library.post.mockResolvedValue({ data: deviceDTO("1", "Pompe renommée") });
      await library.inAnotherComponent(library.useUpdateDeviceOrganisation, ({ update }) => update("1", updatePayload));
      library.post.mockResolvedValue({ data: deviceDTO("3") });
      await library.inAnotherComponent(library.useCreateDeviceOrganisation, ({ create }) => create(createPayload));

      notifyStatus("device-1", "25");
      notifyStatus("device-3", "30");
      applyNotifications();

      expect(entities.value.map(e => [e.label, valueOf(e)])).toEqual([["Groupe 10", null], ["Pompe renommée", "25"], ["Pompe 2", "20"], ["Pompe 3", "30"]]);
    });

    it("garde les mêmes abonnements quel que soit le nombre de chargements, et les rend au démontage", async () => {
      const before = library.subscriptions();
      library.get.mockResolvedValue({ data: [] });
      const { getMany, unmount } = library.mount(library.useDeviceExplorerElements);
      await getMany({ root: true });
      const whenEmpty = library.subscriptions();

      library.get.mockResolvedValue({ data: [groupElementDTO("10"), deviceElementDTO("1"), deviceElementDTO("2")] });
      await getMany({ root: true });
      await getMany({ root: true });
      expect(library.subscriptions()).toBe(whenEmpty);

      unmount();
      expect(library.subscriptions()).toBe(before);
    });

    it("n'ajoute rien à une liste qui n'a pas encore été chargée", async () => {
      const { entities } = library.mount(library.useDeviceExplorerElements);
      library.post.mockResolvedValueOnce({ data: deviceDTO("3") });
      await library.inAnotherComponent(library.useCreateDeviceOrganisation, ({ create }) => create(createPayload));

      expect(entities.value).toHaveLength(0);
    });

    it("n'ajoute un groupe créé ailleurs que s'il est dans le dossier affiché en dernier", async () => {
      const { entities, getMany } = await load();
      library.get.mockResolvedValue({ data: [deviceElementDTO("2")] });
      await getMany({ parentId: "10" });

      library.post.mockResolvedValueOnce({ data: groupDTO("11") });
      await library.inAnotherComponent(library.useCreateGroup, ({ create }) => create(createGroupPayload));
      library.post.mockResolvedValueOnce({ data: groupDTO("12", "10") });
      await library.inAnotherComponent(library.useCreateGroup, ({ create }) => create(createGroupPayload));

      expect(entities.value.map(e => e.id)).toEqual(["2", "12"]);
    });
  });
});
