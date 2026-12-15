import { ref } from "vue";

import { DeviceExplorerElementDetails, type DeviceExplorerElementDetailsDTO, type DeviceExplorerElementFilters, DeviceExplorerElementInfos, type DeviceExplorerElementInfosDTO } from "@dative-gpi/foundation-core-domain/models";
import { onCollectionChanged } from "@dative-gpi/bones-ui";
import { ServiceFactory } from "@dative-gpi/bones-ui/core";

import { createCollectionHandler } from "@dative-gpi/foundation-shared-services/tools";
import { containsSearchTerm } from "@dative-gpi/foundation-shared-domain/tools";

import { DEVICE_EXPLORER_ELEMENTS_URL } from "../../config/urls";

import { useSubscribeToDeviceOrganisations } from "./useDeviceOrganisations";
import { useSubscribeToGroups } from "./useGroups";
import { useTrackDevices } from "./useTrackDevices";

const DeviceExplorerElementServiceFactory = new ServiceFactory<DeviceExplorerElementDetailsDTO, DeviceExplorerElementDetails>("deviceExplorerElement", DeviceExplorerElementDetails).create(factory => factory.build(
  factory.addGetMany<DeviceExplorerElementInfosDTO, DeviceExplorerElementInfos, DeviceExplorerElementFilters>(DEVICE_EXPLORER_ELEMENTS_URL, DeviceExplorerElementInfos),
  factory.addNotify()
));

export const useDeviceExplorerElements = () => {
  const { subscribe: subscribeToDeviceOrganisations } = useSubscribeToDeviceOrganisations();
  const { subscribe: subscribeToGroups } = useSubscribeToGroups();
  const trackDevices = useTrackDevices<DeviceExplorerElementInfos>();

  const fetching = ref(false);
  const entities = ref<DeviceExplorerElementInfos[]>([]);
  const filters = ref<DeviceExplorerElementFilters>();
  let loaded = false;

  const filterMethod = (el: DeviceExplorerElementInfos): boolean => {
    // Une notification n'ajoute rien à une liste qui n'a pas encore été chargée.
    if (!loaded) {
      return false;
    }
    if (!filters.value) {
      return true;
    }
    if (!filters.value.search) {
      return (filters.value.root && !el.parentId) || (!!filters.value.parentId && filters.value.parentId === el.parentId);
    }

    return (!filters.value.parentId || el.path.some(p => p.id === filters.value!.parentId)) &&
      containsSearchTerm({ label: el.label, code: el.code, tags: el.tags }, filters.value.search.toLowerCase());
  };

  const onCollectionChangedCustom = onCollectionChanged(entities, filterMethod);

  const getMany = async (filter?: DeviceExplorerElementFilters) => {
    fetching.value = true;
    filters.value = filter;

    try {
      entities.value = await DeviceExplorerElementServiceFactory.getMany(filters.value);
      loaded = true;
      trackDevices(entities);
    }
    finally {
      fetching.value = false;
    }
  }

  subscribeToDeviceOrganisations("all",
    createCollectionHandler(
      onCollectionChangedCustom,
      DeviceExplorerElementInfos.fromDeviceOrganisation
    )
  );

  subscribeToGroups("all",
    createCollectionHandler(
      onCollectionChangedCustom,
      DeviceExplorerElementInfos.fromGroup
    )
  );

  return {
    fetching,
    getMany,
    entities
  }
};
