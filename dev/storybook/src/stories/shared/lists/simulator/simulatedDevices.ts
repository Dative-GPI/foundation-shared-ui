import { ComposableFactory, ServiceFactory } from "@dative-gpi/bones-ui/core";
import { buildURL } from "@dative-gpi/bones-ui/tools";

import { DeviceOrganisationDetails, DeviceOrganisationInfos, type DeviceOrganisationDetailsDTO, type DeviceOrganisationFilters, type DeviceOrganisationInfosDTO } from "@dative-gpi/foundation-core-domain/models";
import type { TableBlock, TableBlockQuery } from "@dative-gpi/foundation-shared-components/composables";

import { SIMULATED_DEVICES_URL } from "./simulatedServer";

// Le service de la liste simulée, écrit comme ceux de la lib (`useDeviceOrganisations`) : `getMany` charge toute la
// liste, `getBlock` un bloc. Bones ne donne que le corps d'une réponse : le total, lu dans l'en-tête, y est ajouté.
const SimulatedDeviceServiceFactory = new ServiceFactory<DeviceOrganisationDetailsDTO, DeviceOrganisationDetails>("simulatedDevice", DeviceOrganisationDetails).create(factory => factory.build(
  factory.addNotify(),
  factory.addGetMany<DeviceOrganisationInfosDTO, DeviceOrganisationInfos, DeviceOrganisationFilters>(SIMULATED_DEVICES_URL, DeviceOrganisationInfos),
  ServiceFactory.addCustom("getBlock", async (axios, { skip, take, count }: TableBlockQuery) => {
    const response = await axios.get(buildURL(SIMULATED_DEVICES_URL, { skip, take, count: count ? true : null }));
    return { ...response, data: { devices: response.data, total: response.headers["x-total-count"] ?? null } };
  }, ({ devices, total }: { devices: DeviceOrganisationInfosDTO[], total: string | null }): TableBlock<DeviceOrganisationInfos> => ({
    items: devices.map(dto => new DeviceOrganisationInfos(dto)),
    total: total == null ? null : Number(total)
  }))
));

export const useSimulatedDevices = ComposableFactory.getMany(SimulatedDeviceServiceFactory);
export const getSimulatedDevicesBlock = SimulatedDeviceServiceFactory.getBlock;
