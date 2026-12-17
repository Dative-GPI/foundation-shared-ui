import { ref } from "vue";

import type { DeviceOrganisationDetailsDTO } from "@dative-gpi/foundation-core-domain/models";
import { delay } from "@dative-gpi/bones-ui/tools";
import { collatedSort } from "@dative-gpi/foundation-shared-components/utils";

import { onSimulatedGet } from "@/plugins/axiosmock";
import { DEVICEORGANISATIONS, MANUFACTURERS, MODELS } from "@/mocks";

export const SIMULATED_DEVICES_URL = "/api/simulator/device-organisations";
export const SIMULATED_COUNT_URL = `${SIMULATED_DEVICES_URL}/count`;
export const SIMULATED_MODELS_URL = "/api/simulator/models";

/** Une requête reçue par le serveur simulé. `answer` et `duration` sont `null` tant qu'elle attend sa réponse. */
export interface SimulatedRequest {
  id: number;
  label: string;
  status: "waiting" | "answered" | "failed" | "cancelled";
  answer: string | null;
  duration: number | null;
}

/** L'état du réseau : normal, lent, irrégulier (les réponses arrivent dans le désordre) ou en panne. */
export type SimulatedNetwork = "normal" | "slow" | "irregular" | "down";

// Le délai d'une réponse, en ms, d'après le numéro de la requête.
const LATENCIES: Record<SimulatedNetwork, (id: number) => number> = {
  normal: () => 500,
  slow: () => 3000,
  irregular: id => id % 2 === 0 ? 1500 : 100,
  down: () => 500
};

const UNAVAILABLE = 503;

/** L'erreur vient d'une panne voulue par le simulateur, pas d'un défaut du code. */
export const isSimulatedFailure = (error: unknown): boolean => (error as { response?: { status: number } | null }).response?.status === UNAVAILABLE;

// Ce que le serveur sait d'un équipement pour chercher, filtrer et trier, sans construire tout l'équipement. Les modèles
// et les fabricants alternent d'une ligne à l'autre.
interface SimulatedFields {
  id: string;
  index: number;
  label: string;
  code: string;
  modelId: string;
  modelLabel: string;
  manufacturerLabel: string;
}

// L'équipement d'une position de la liste : les `added` ajoutés en tête, puis ceux de départ, qui descendent d'autant.
const fieldsAt = (position: number, added: number): SimulatedFields => {
  const index = position - added;
  const isNew = index < 0;
  const id = isNew ? `new-${-index}` : `${index + 1}`;
  const model = MODELS[Math.max(index, 0) % MODELS.length];
  return {
    id,
    index: Math.max(index, 0),
    label: isNew ? `New device ${-index}` : `Device ${index + 1}`,
    code: `D-${id}`,
    modelId: model.id,
    modelLabel: model.label,
    manufacturerLabel: MANUFACTURERS[Math.max(index, 0) % MANUFACTURERS.length].label
  };
};

const ID_PREFIX = "device-organisation-";

// Un équipement des mocks, avec ses propres id, libellé, modèle et fabricant.
const simulatedDevice = ({ id, index, label, code }: SimulatedFields): DeviceOrganisationDetailsDTO => {
  const model = MODELS[index % MODELS.length];
  const manufacturer = MANUFACTURERS[index % MANUFACTURERS.length];
  return {
    ...DEVICEORGANISATIONS[index % DEVICEORGANISATIONS.length],
    id: `${ID_PREFIX}${id}`,
    deviceId: `device-${id}`,
    label,
    code,
    modelId: model.id,
    modelLabel: model.label,
    manufacturerId: manufacturer.id,
    manufacturerLabel: manufacturer.label
  };
};

// Ce que le serveur lit dans une demande : la recherche, le filtre des modèles et le tri, comme l'API prévue. Le tri est
// une liste de colonnes, le groupe d'abord, chacune avec son sens (D36).
interface SimulatedQuery {
  search: string | null;
  modelsIds: string[];
  sorts: { field: keyof SimulatedFields, isDesc: boolean }[];
}

const SORTABLE_FIELDS: (keyof SimulatedFields)[] = ["label", "code", "modelLabel", "manufacturerLabel"];

// Bones envoie un tableau élément par élément, avec son index : `modelsIds[0]=1&modelsIds[1]=2`.
const listOf = (params: URLSearchParams, name: string): string[] => {
  const values: string[] = [];
  params.forEach((value, key) => {
    const match = key.match(/^(\w+)\[(\d+)\]$/);
    if (match != null && match[1] === name) {
      values[Number(match[2])] = value;
    }
  });
  return values;
};

const queryOf = (params: URLSearchParams): SimulatedQuery => {
  const sortDesc = listOf(params, "sortDesc");
  return {
    search: params.get("search")?.toLowerCase() || null,
    modelsIds: listOf(params, "modelsIds"),
    sorts: listOf(params, "sortBy").flatMap((sortBy, index) => {
      const field = SORTABLE_FIELDS.find(candidate => candidate === sortBy);
      return field != null ? [{ field, isDesc: sortDesc[index] === "true" }] : [];
    })
  };
};

const isFound = (fields: SimulatedFields, { search, modelsIds }: SimulatedQuery): boolean =>
  (search == null || fields.label.toLowerCase().includes(search) || fields.code.toLowerCase().includes(search))
  && (modelsIds.length === 0 || modelsIds.includes(fields.modelId));

/**
 * Le serveur du simulateur : une liste d'équipements, qui répond selon l'état du réseau (`network`) et tient le journal
 * des requêtes. Il suit l'API prévue pour le mode serveur : les équipements d'un bloc (`skip`, `take`), cherchés
 * (`search`, dans le libellé et le code), filtrés (`modelsIds`) et triés (`sortBy`, `sortDesc`, des listes), et leur nombre à une
 * adresse à part, avec la même recherche et les mêmes filtres. Sans `take`, il envoie toute la liste, comme l'API
 * actuelle.
 */
export const useSimulatedServer = () => {
  const network = ref<SimulatedNetwork>("normal");
  const devicesCount = ref(0);
  // Les équipements ajoutés en tête de la liste depuis le début du scénario, le plus récent en premier.
  const addedCount = ref(0);
  // Les équipements renommés (leur nouveau libellé) et retirés pendant le scénario, par id. `changes` les compte : une
  // liste trouvée avant l'un d'eux est à refaire.
  const renamed = new Map<string, string>();
  const removed = new Set<string>();
  let changes = 0;
  // De la plus récente à la plus ancienne.
  const requests = ref<SimulatedRequest[]>([]);

  let lastRequestId = 0;

  // Repart avec une autre liste et un journal vide. Le réseau garde son état.
  const restart = (count: number) => {
    devicesCount.value = count;
    addedCount.value = 0;
    requests.value = [];
    renamed.clear();
    removed.clear();
    changes++;
  };

  // La liste change sur le serveur : `count` équipements de plus en tête, qui font descendre tous les autres.
  const addDevices = (count: number) => {
    addedCount.value += count;
  };

  // L'équipement d'une position, avec son nouveau libellé s'il a été renommé.
  const currentFieldsAt = (position: number, added: number): SimulatedFields => {
    const fields = fieldsAt(position, added);
    const label = renamed.get(fields.id);
    return label == null ? fields : { ...fields, label };
  };

  // La position d'un équipement d'après son id : ceux de départ ont le leur (« 12 »), ceux ajoutés en tête « new-3 ».
  const positionOf = (fieldsId: string): number => fieldsId.startsWith("new-")
    ? addedCount.value - Number(fieldsId.slice("new-".length))
    : Number(fieldsId) - 1 + addedCount.value;

  // Renomme un équipement, et rend ce qu'en dirait une notification.
  const renameDevice = (id: string): DeviceOrganisationDetailsDTO => {
    const fieldsId = id.slice(ID_PREFIX.length);
    const position = positionOf(fieldsId);
    renamed.set(fieldsId, `${fieldsAt(position, addedCount.value).label} (renamed)`);
    changes++;
    return simulatedDevice(currentFieldsAt(position, addedCount.value));
  };

  // Crée un équipement en tête de la liste, et rend ce qu'en dirait une notification.
  const createDevice = (): DeviceOrganisationDetailsDTO => {
    addDevices(1);
    return simulatedDevice(currentFieldsAt(0, addedCount.value));
  };

  const removeDevice = (id: string) => {
    removed.add(id.slice(ID_PREFIX.length));
    changes++;
  };

  // La dernière liste trouvée : les blocs suivants d'une même demande ne la recalculent pas.
  let lastFound: { key: string, positions: number[] } | null = null;

  // Les positions des équipements qui correspondent à la demande, dans l'ordre de son tri, puis dans le leur.
  const positionsOf = (count: number, query: SimulatedQuery): number[] => {
    const added = addedCount.value;
    const key = JSON.stringify({ count, added, changes, query });
    if (lastFound?.key !== key) {
      const devices = Array.from({ length: count + added }, (_, position) => ({ position, fields: currentFieldsAt(position, added) }))
        .filter(({ fields }) => !removed.has(fields.id) && isFound(fields, query));
      const compare = (a: SimulatedFields, b: SimulatedFields): number => {
        for (const { field, isDesc } of query.sorts) {
          const result = collatedSort(a[field], b[field]);
          if (result !== 0) {
            return isDesc ? -result : result;
          }
        }
        return 0;
      };
      devices.sort((a, b) => compare(a.fields, b.fields) || a.position - b.position);
      lastFound = { key, positions: devices.map(({ position }) => position) };
    }
    return lastFound.positions;
  };

  // Attend, puis répond ce que `read` lit dans la liste à ce moment-là. `label` et `answer` sont pour le journal.
  const reply = async <T>(label: string, slowness: number, signal: AbortSignal | null, read: () => { data: T; answer: string }) => {
    const id = ++lastRequestId;
    const latency = LATENCIES[network.value](id) * slowness;
    const isDown = network.value === "down";
    const receivedAt = performance.now();
    requests.value = [{ id, label, status: "waiting", answer: null, duration: null }, ...requests.value];

    const cancelled = new Promise<void>(resolve => signal?.addEventListener("abort", () => resolve()));
    await Promise.race([delay(latency), cancelled]);

    const status = signal?.aborted ? "cancelled" : isDown ? "failed" : "answered";
    const { data, answer } = status === "answered" ? read() : { data: null, answer: null };
    const duration = Math.round(performance.now() - receivedAt);
    requests.value = requests.value.map(request => request.id === id ? { ...request, status, answer, duration } : request);

    // Axios ne lit pas la réponse d'une requête annulée.
    return { status: status === "failed" ? UNAVAILABLE : 200, data, headers: {} };
  };

  onSimulatedGet(SIMULATED_DEVICES_URL, (url, signal) => {
    const search = url.split("?")[1];
    const params = new URLSearchParams(search);
    // Un autre scénario, avec une autre liste, peut commencer avant la réponse.
    const count = devicesCount.value;
    return reply(search ? `?${search}` : "everything", 1, signal, () => {
      const positions = positionsOf(count, queryOf(params));
      const skip = Number(params.get("skip") ?? 0);
      const take = Number(params.get("take") ?? positions.length);
      const added = addedCount.value;
      const rows = positions.slice(skip, skip + take).map(position => simulatedDevice(currentFieldsAt(position, added)));
      return { data: rows, answer: `${rows.length} rows` };
    });
  });

  // Compter toute la liste prend plus de temps que d'en lire un bloc.
  onSimulatedGet(SIMULATED_COUNT_URL, (url, signal) => {
    const search = url.split("?")[1];
    const params = new URLSearchParams(search);
    const count = devicesCount.value;
    return reply(search ? `/count?${search}` : "/count", 2, signal, () => {
      const total = positionsOf(count, queryOf(params)).length;
      return { data: total, answer: total.toString() };
    });
  });

  // Les modèles des équipements : la liste les charge pour les valeurs du filtre de sa colonne « Model ».
  onSimulatedGet(SIMULATED_MODELS_URL, (_, signal) => reply("/models", 1, signal, () => ({ data: MODELS, answer: `${MODELS.length} models` })));

  return {
    network,
    requests,
    restart,
    addDevices,
    renameDevice,
    createDevice,
    removeDevice
  };
};
