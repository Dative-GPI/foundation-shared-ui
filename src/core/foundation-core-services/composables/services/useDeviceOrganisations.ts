import { type Ref } from "vue";

import { type ChangeDeviceOrganisationGroupDTO, type ChangeDeviceOrganisationLocationDTO, type CreateDeviceOrganisationDTO, DeviceOrganisationDetails, type DeviceOrganisationDetailsDTO, type DeviceOrganisationFilters, DeviceOrganisationInfos, type DeviceOrganisationInfosDTO, type UpdateDeviceOrganisationDTO } from "@dative-gpi/foundation-core-domain/models";
import { ComposableFactory, ServiceFactory } from "@dative-gpi/bones-ui/core";
import { buildURL } from "@dative-gpi/bones-ui/tools";

import { DEVICE_ORGANISATIONS_COUNT_URL, DEVICE_ORGANISATIONS_URL, DEVICE_ORGANISATION_URL, DEVICE_ORGANISATION_GROUP_URL, DEVICE_ORGANISATION_LOCATION_URL } from "../../config/urls";

import { useTrackDeviceConnectivity, useWatchDeviceConnectivity } from "./useDeviceConnectivities";
import { useTrackDeviceStatuses, useWatchDeviceStatuses } from "./useDeviceStatuses";
import { useTrackDevices } from "./useTrackDevices";

const DeviceOrganisationServiceFactory = new ServiceFactory<DeviceOrganisationDetailsDTO, DeviceOrganisationDetails>("deviceOrganisation", DeviceOrganisationDetails).create(factory => factory.build(
  factory.addGet(DEVICE_ORGANISATION_URL),
  factory.addGetMany<DeviceOrganisationInfosDTO, DeviceOrganisationInfos, DeviceOrganisationFilters>(DEVICE_ORGANISATIONS_URL, DeviceOrganisationInfos),
  // Le nombre d'équipements de `getMany` avec les mêmes filtres, sans pagination : une liste chargée par blocs (mode
  // serveur) en tire la taille de sa barre de défilement.
  ServiceFactory.addCustom("countMany", (axios, filters: DeviceOrganisationFilters) => axios.get(buildURL(DEVICE_ORGANISATIONS_COUNT_URL(), filters)), (count: number) => count),
  factory.addCreate<CreateDeviceOrganisationDTO>(DEVICE_ORGANISATIONS_URL),
  factory.addUpdate<UpdateDeviceOrganisationDTO>(DEVICE_ORGANISATION_URL),
  factory.addRemove(DEVICE_ORGANISATION_URL),
  factory.addNotify(notifyService => ({
    ...ServiceFactory.addCustom("changeGroup", (axios, deviceOrganisationId: string, payload: ChangeDeviceOrganisationGroupDTO) => axios.put(DEVICE_ORGANISATION_GROUP_URL(deviceOrganisationId), payload), (dto: DeviceOrganisationDetailsDTO) => {
      const result = new DeviceOrganisationDetails(dto);
      notifyService.notify("update", result);
      return result;
    }),
    ...ServiceFactory.addCustom("changeLocation", (axios, deviceOrganisationId: string, payload: ChangeDeviceOrganisationLocationDTO) => axios.put(DEVICE_ORGANISATION_LOCATION_URL(deviceOrganisationId), payload), (dto: DeviceOrganisationDetailsDTO) => {
      const result = new DeviceOrganisationDetails(dto);
      notifyService.notify("update", result);
      return result;
    }),
    notifyReset: () => notifyService.notify("reset")
  }))
));

const trackDeviceOrganisation = () => {
  const { track: trackDeviceStatuses } = useTrackDeviceStatuses();
  const { track: trackDeviceConnectivity } = useTrackDeviceConnectivity();

  const { watchOne: watchDeviceStatuses } = useWatchDeviceStatuses();
  const { watchOne: watchDeviceConnectivity } = useWatchDeviceConnectivity();

  return (deviceOrganisation: Ref<DeviceOrganisationDetails>) => {
    watchDeviceStatuses(deviceOrganisation.value.status.id);
    watchDeviceConnectivity(deviceOrganisation.value.connectivity.id);

    trackDeviceStatuses(deviceOrganisation.value.status, s => deviceOrganisation.value.status = s);
    trackDeviceConnectivity(deviceOrganisation.value.connectivity, c => deviceOrganisation.value.connectivity = c);
  }
};

export const useSubscribeToDeviceOrganisations = ComposableFactory.subscribe(DeviceOrganisationServiceFactory);

export const resetDeviceOrganisations = DeviceOrganisationServiceFactory.notifyReset;

export const useDeviceOrganisation = ComposableFactory.get(DeviceOrganisationServiceFactory, trackDeviceOrganisation);
export const useDeviceOrganisations = ComposableFactory.getMany(DeviceOrganisationServiceFactory, useTrackDevices<DeviceOrganisationInfos>);
export const useCreateDeviceOrganisation = ComposableFactory.create(DeviceOrganisationServiceFactory, trackDeviceOrganisation);
export const useUpdateDeviceOrganisation = ComposableFactory.update(DeviceOrganisationServiceFactory, trackDeviceOrganisation);
export const useDeviceOrganisationsCount = ComposableFactory.custom(DeviceOrganisationServiceFactory.countMany);
export const useRemoveDeviceOrganisation = ComposableFactory.remove(DeviceOrganisationServiceFactory);
export const useChangeDeviceOrganisationGroup = ComposableFactory.custom(DeviceOrganisationServiceFactory.changeGroup, trackDeviceOrganisation);
export const useChangeDeviceOrganisationLocation = ComposableFactory.custom(DeviceOrganisationServiceFactory.changeLocation, trackDeviceOrganisation);