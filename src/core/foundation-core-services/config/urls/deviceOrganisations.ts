import { CORE_URL } from "./base";

export const DEVICE_ORGANISATIONS_URL = () => `${CORE_URL()}/device-organisations`;
// Le nombre d'équipements qui correspondent aux mêmes filtres que `GET device-organisations` (spec des tables virtuelles,
// D12). Le backend ne l'a pas encore : les stories le simulent.
export const DEVICE_ORGANISATIONS_COUNT_URL = () => `${DEVICE_ORGANISATIONS_URL()}/count`;
export const DEVICE_ORGANISATION_URL = (deviceOrganisationId: string) => `${DEVICE_ORGANISATIONS_URL()}/${encodeURIComponent(deviceOrganisationId)}`;
export const DEVICE_ORGANISATION_GROUP_URL = (deviceOrganisationId: string) => `${DEVICE_ORGANISATION_URL(deviceOrganisationId)}/group`;
export const DEVICE_ORGANISATION_LOCATION_URL = (deviceOrganisationId: string) => `${DEVICE_ORGANISATION_URL(deviceOrganisationId)}/location`;