import { onUnmounted, type Ref, toRaw } from "vue";

import type { DeviceConnectivityDetails, DeviceExplorerElementInfos, DeviceStatusDetails } from "@dative-gpi/foundation-core-domain/models";

import { useSubscribeToDeviceConnectivities, useWatchDeviceConnectivity } from "./useDeviceConnectivities";
import { useSubscribeToDeviceStatuses, useWatchDeviceStatuses } from "./useDeviceStatuses";

// `null` pour un groupe de l'explorateur, qui n'a ni statut ni connectivité.
type TrackedDevice = Pick<DeviceExplorerElementInfos, "connectivity" | "status">;

// En millisecondes. Chaque donnée reçue d'un équipement notifie sa connectivité, puis son statut, et chaque nouvelle
// liste relance tout ce qui la parcourt (filtres, tri, rendu) : une liste par notification bloquerait la page.
const GROUPING_DELAY = 250;

/**
 * Tient à jour le statut et la connectivité des équipements d'une liste, avec un seul abonnement de chaque type.
 *
 * Un équipement n'est jamais modifié : une copie le remplace dans un nouveau tableau, ce que voit un `shallowRef` comme
 * un `ref`. Les autres gardent leur référence. Les notifications reçues coup sur coup sont appliquées ensemble.
 *
 * Renvoie la fonction à appeler après chaque chargement avec la `Ref` de la liste, la même à chaque fois. Réservé aux
 * composables de ce dossier : `index.ts` ne l'exporte pas.
 */
export const useTrackDevices = <T extends TrackedDevice>() => {
  const { subscribe: subscribeToDeviceConnectivities } = useSubscribeToDeviceConnectivities();
  const { subscribe: subscribeToDeviceStatuses } = useSubscribeToDeviceStatuses();

  const { watchMany: watchDevicesConnectivity } = useWatchDeviceConnectivity();
  const { watchMany: watchDevicesStatuses } = useWatchDeviceStatuses();

  const receivedConnectivities = new Map<string, DeviceConnectivityDetails>();
  const receivedStatuses = new Map<string, DeviceStatusDetails>();

  let devices: Ref<T[]> | null = null;
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const replaceDevices = (trackedDevices: Ref<T[]>): void => {
    let replaced = false;

    // Les objets bruts : lire 2 000 équipements à travers le proxy d'un `ref` profond serait bien plus lent.
    const nextDevices = toRaw(trackedDevices.value).map(device => {
      const connectivity = device.connectivity && receivedConnectivities.get(device.connectivity.id);
      const status = device.status && receivedStatuses.get(device.status.id);

      if (!connectivity && !status) {
        return device;
      }

      replaced = true;
      // Une copie de la même classe, que `{ ...device }` perdrait.
      const copy: T = Object.create(Object.getPrototypeOf(device));
      return Object.assign(copy, device, {
        connectivity: connectivity || device.connectivity,
        status: status || device.status
      });
    });

    if (replaced) {
      trackedDevices.value = nextDevices;
    }
  };

  const applyReceived = (): void => {
    timeout = null;
    if (devices) {
      replaceDevices(devices);
    }
    receivedConnectivities.clear();
    receivedStatuses.clear();
  };

  const scheduleApply = (): void => {
    timeout ??= setTimeout(applyReceived, GROUPING_DELAY);
  };

  // Abonnés dès la création, et non après un chargement : un composant démonté entre-temps ne rendrait jamais l'abonnement.
  subscribeToDeviceConnectivities("update", (_event, connectivity) => {
    receivedConnectivities.set(connectivity.id, connectivity);
    scheduleApply();
  });

  subscribeToDeviceStatuses("update", (_event, status) => {
    receivedStatuses.set(status.id, status);
    scheduleApply();
  });

  onUnmounted(() => {
    if (timeout) {
      clearTimeout(timeout);
    }
  });

  return (loadedDevices: Ref<T[]>): void => {
    devices = loadedDevices;

    watchDevicesConnectivity();
    watchDevicesStatuses();
  };
};
