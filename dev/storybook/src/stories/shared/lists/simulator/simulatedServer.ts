import { ref } from "vue";

import type { DeviceOrganisationInfosDTO } from "@dative-gpi/foundation-core-domain/models";
import { delay } from "@dative-gpi/bones-ui/tools";

import { onSimulatedGet } from "@/plugins/axiosmock";
import { DEVICEORGANISATIONS } from "@/mocks";

export const SIMULATED_DEVICES_URL = "/api/simulator/device-organisations";

/** Une requête reçue par le serveur simulé. `rows` et `duration` sont `null` tant qu'il n'a pas répondu. */
export interface SimulatedRequest {
  id: number;
  query: string;
  rows: number | null;
  duration: number | null;
}

// Un équipement des mocks, avec son propre id et son propre libellé.
const simulatedDevice = (index: number): DeviceOrganisationInfosDTO => ({
  ...DEVICEORGANISATIONS[index % DEVICEORGANISATIONS.length],
  id: `device-organisation-${index + 1}`,
  deviceId: `device-${index + 1}`,
  label: `Device ${index + 1}`,
  code: `D-${index + 1}`
});

/**
 * Le serveur du simulateur : une liste d'équipements, qui répond après `latency` ms et tient le journal des requêtes.
 * Il suit l'API prévue pour le mode serveur (`skip`, `take`, et avec `count=true` le total dans l'en-tête
 * `X-Total-Count`). Sans `take`, il envoie toute la liste, comme l'API actuelle.
 */
export const useSimulatedServer = () => {
  const devicesCount = ref(0);
  const latency = ref(500);
  // De la plus récente à la plus ancienne.
  const requests = ref<SimulatedRequest[]>([]);

  let lastRequestId = 0;

  // Repart avec une autre liste et un journal vide.
  const restart = (count: number) => {
    devicesCount.value = count;
    requests.value = [];
  };

  const reply = async (url: string) => {
    const search = url.split("?")[1] ?? "";
    const query = new URLSearchParams(search);
    const total = devicesCount.value;
    const skip = Number(query.get("skip") ?? 0);
    const take = Number(query.get("take") ?? total);
    const length = Math.max(0, Math.min(take, total - skip));
    const headers: Record<string, string> = {};
    if (query.get("count") === "true") {
      headers["x-total-count"] = total.toString();
    }

    const id = ++lastRequestId;
    const receivedAt = performance.now();
    requests.value = [{ id, query: search, rows: null, duration: null }, ...requests.value];

    await delay(latency.value);

    const duration = Math.round(performance.now() - receivedAt);
    requests.value = requests.value.map(request => request.id === id ? { ...request, rows: length, duration } : request);
    return {
      status: 200,
      data: Array.from({ length }, (_, index) => simulatedDevice(skip + index)),
      headers
    };
  };

  onSimulatedGet(SIMULATED_DEVICES_URL, reply);

  return {
    latency,
    requests,
    restart
  };
};
