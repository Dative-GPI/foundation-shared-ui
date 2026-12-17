import { ComposableFactory, ServiceFactory } from "@dative-gpi/bones-ui/core";

import { DeviceOrganisationDetails, DeviceOrganisationInfos, type DeviceOrganisationDetailsDTO, type DeviceOrganisationFilters, type DeviceOrganisationInfosDTO } from "@dative-gpi/foundation-core-domain/models";
import type { TableSlice } from "@dative-gpi/foundation-shared-components/composables";

import { SIMULATED_COUNT_URL, SIMULATED_DEVICES_URL } from "./simulatedServer";

// Le service de la liste simulée, écrit comme ceux de la lib (`useDeviceOrganisations`), et privé comme eux : la liste
// n'utilise que ses composables. `getMany` charge toute la liste, ou une partie avec `skip` et `take`.
const SimulatedDeviceServiceFactory = new ServiceFactory<DeviceOrganisationDetailsDTO, DeviceOrganisationDetails>("simulatedDevice", DeviceOrganisationDetails).create(factory => factory.build(
  factory.addNotify(),
  factory.addGetMany<DeviceOrganisationInfosDTO, DeviceOrganisationInfos, DeviceOrganisationFilters & Partial<TableSlice>>(SIMULATED_DEVICES_URL, DeviceOrganisationInfos),
  ServiceFactory.addCustom("countMany", axios => axios.get(SIMULATED_COUNT_URL), (count: number) => count)
));

export const useSimulatedDevices = ComposableFactory.getMany(SimulatedDeviceServiceFactory);
export const useSimulatedDevicesCount = ComposableFactory.custom(SimulatedDeviceServiceFactory.countMany);
