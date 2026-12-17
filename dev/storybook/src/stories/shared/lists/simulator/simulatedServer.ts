import { ref } from "vue";

import type { DeviceOrganisationInfosDTO } from "@dative-gpi/foundation-core-domain/models";
import { delay } from "@dative-gpi/bones-ui/tools";

import { onSimulatedGet } from "@/plugins/axiosmock";
import { DEVICEORGANISATIONS } from "@/mocks";

export const SIMULATED_DEVICES_URL = "/api/simulator/device-organisations";
export const SIMULATED_COUNT_URL = `${SIMULATED_DEVICES_URL}/count`;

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

// Un équipement des mocks, avec son propre id et son propre libellé.
const simulatedDevice = (id: string, label: string, index: number): DeviceOrganisationInfosDTO => ({
  ...DEVICEORGANISATIONS[index % DEVICEORGANISATIONS.length],
  id: `device-organisation-${id}`,
  deviceId: `device-${id}`,
  label,
  code: `D-${id}`
});

/**
 * Le serveur du simulateur : une liste d'équipements, qui répond selon l'état du réseau (`network`) et tient le journal
 * des requêtes. Il suit l'API prévue pour le mode serveur : les équipements d'un bloc (`skip`, `take`), et leur nombre à
 * une adresse à part. Sans `take`, il envoie toute la liste, comme l'API actuelle.
 */
export const useSimulatedServer = () => {
  const network = ref<SimulatedNetwork>("normal");
  const devicesCount = ref(0);
  // Les équipements ajoutés en tête de la liste depuis le début du scénario, le plus récent en premier.
  const addedCount = ref(0);
  // De la plus récente à la plus ancienne.
  const requests = ref<SimulatedRequest[]>([]);

  let lastRequestId = 0;

  // Repart avec une autre liste et un journal vide. Le réseau garde son état.
  const restart = (count: number) => {
    devicesCount.value = count;
    addedCount.value = 0;
    requests.value = [];
  };

  // La liste change sur le serveur : `count` équipements de plus en tête, qui font descendre tous les autres.
  const addDevices = (count: number) => {
    addedCount.value += count;
  };

  const deviceAt = (position: number): DeviceOrganisationInfosDTO => {
    const index = position - addedCount.value;
    return index < 0 ? simulatedDevice(`new-${-index}`, `New device ${-index}`, 0) : simulatedDevice(`${index + 1}`, `Device ${index + 1}`, index);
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
    const query = new URLSearchParams(search);
    // Un autre scénario, avec une autre liste, peut commencer avant la réponse.
    const count = devicesCount.value;
    return reply(search ? `?${search}` : "everything", 1, signal, () => {
      const total = count + addedCount.value;
      const skip = Number(query.get("skip") ?? 0);
      const take = Number(query.get("take") ?? total);
      const length = Math.max(0, Math.min(take, total - skip));
      return { data: Array.from({ length }, (_, index) => deviceAt(skip + index)), answer: `${length} rows` };
    });
  });

  // Compter toute la liste prend plus de temps que d'en lire un bloc.
  onSimulatedGet(SIMULATED_COUNT_URL, (_, signal) => {
    const count = devicesCount.value;
    return reply("/count", 2, signal, () => {
      const total = count + addedCount.value;
      return { data: total, answer: total.toString() };
    });
  });

  return {
    network,
    requests,
    restart,
    addDevices
  };
};
