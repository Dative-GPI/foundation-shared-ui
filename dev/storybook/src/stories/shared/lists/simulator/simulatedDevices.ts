import { ComposableFactory, ServiceFactory } from "@dative-gpi/bones-ui/core";
import { buildURL } from "@dative-gpi/bones-ui/tools";

import { DeviceOrganisationDetails, DeviceOrganisationInfos, ModelDetails, ModelInfos, type DeviceOrganisationDetailsDTO, type DeviceOrganisationFilters, type DeviceOrganisationInfosDTO, type ModelDetailsDTO, type ModelFilters, type ModelInfosDTO } from "@dative-gpi/foundation-core-domain/models";
import type { TableQuery } from "@dative-gpi/foundation-shared-components/composables";

import { SIMULATED_COUNT_URL, SIMULATED_DEVICES_URL, SIMULATED_MODELS_URL } from "./simulatedServer";

// Le service de la liste simulée, écrit comme ceux de la lib (`useDeviceOrganisations`), et privé comme eux : la liste
// n'utilise que ses composables. `getMany` charge toute la liste, ou une partie avec `skip` et `take`, cherchée, filtrée
// et triée ; `countMany` compte ce que trouvent la même recherche et les mêmes filtres. Les notifications sont celles
// qu'enverrait le hub de l'application quand un équipement est créé, change ou disparaît.
const SimulatedDeviceServiceFactory = new ServiceFactory<DeviceOrganisationDetailsDTO, DeviceOrganisationDetails>("simulatedDevice", DeviceOrganisationDetails).create(factory => factory.build(
  factory.addNotify(notifyService => ({
    notifyAdd: (device: DeviceOrganisationDetailsDTO) => notifyService.notify("add", new DeviceOrganisationDetails(device)),
    notifyUpdate: (device: DeviceOrganisationDetailsDTO) => notifyService.notify("update", new DeviceOrganisationDetails(device)),
    notifyRemove: (id: string) => notifyService.notify("delete", id)
  })),
  factory.addGetMany<DeviceOrganisationInfosDTO, DeviceOrganisationInfos, DeviceOrganisationFilters & Partial<TableQuery>>(SIMULATED_DEVICES_URL, DeviceOrganisationInfos),
  ServiceFactory.addCustom("countMany", (axios, filters: DeviceOrganisationFilters) => axios.get(buildURL(SIMULATED_COUNT_URL, filters)), (count: number) => count)
));

// Les modèles, que la liste charge à part pour les valeurs du filtre de leur colonne.
const SimulatedModelServiceFactory = new ServiceFactory<ModelDetailsDTO, ModelDetails>("simulatedModel", ModelDetails).create(factory => factory.build(
  factory.addNotify(),
  factory.addGetMany<ModelInfosDTO, ModelInfos, ModelFilters>(SIMULATED_MODELS_URL, ModelInfos)
));

// Comme `resetDeviceOrganisations` dans la lib : le serveur simulé prévient les composables, la liste n'y touche pas.
export const notifySimulatedDeviceAdd = SimulatedDeviceServiceFactory.notifyAdd;
export const notifySimulatedDeviceUpdate = SimulatedDeviceServiceFactory.notifyUpdate;
export const notifySimulatedDeviceRemoval = SimulatedDeviceServiceFactory.notifyRemove;

export const useSimulatedDevices = ComposableFactory.getMany(SimulatedDeviceServiceFactory);
export const useSimulatedDevicesCount = ComposableFactory.custom(SimulatedDeviceServiceFactory.countMany);
export const useSimulatedModels = ComposableFactory.getMany(SimulatedModelServiceFactory);
