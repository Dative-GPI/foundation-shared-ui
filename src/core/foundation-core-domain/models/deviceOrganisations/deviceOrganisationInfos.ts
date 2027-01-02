import { DeviceConnectivityDetails, type DeviceConnectivityDetailsDTO } from "../deviceConnectivities/deviceConnectivityDetails";
import { DeviceStatusDetails, type DeviceStatusDetailsDTO } from "../deviceStatuses/deviceStatusDetails";
import { DeviceOrganisationAlert, type DeviceOrganisationAlertDTO } from "./deviceOrganisationAlert";
import { ModelStatusInfos, type ModelStatusInfosDTO } from "../modelStatuses/modelStatusInfos";
import { type EntityType } from "@dative-gpi/foundation-shared-domain/enums";
import { PathCrumb, type PathCrumbDTO } from "../shared/pathCrumb";
import { Address, type AddressDTO } from "@dative-gpi/foundation-shared-domain";
import { SubgroupingInfos } from "../subgroupings";

export class DeviceOrganisationInfos {
  id: string;
  deviceId: string;
  manufacturerId: string;
  manufacturerLabel: string;
  latitude: number | null;
  longitude: number | null;
  articleId: string;
  articleLabel: string;
  articleCode: string;
  modelId: string;
  modelLabel: string;
  ownerId: string | null;
  ownerLabel: string | null;
  ownerAddress: Address | null;
  organisationId: string | null;
  managerId: string | null;
  managerName: string | null;
  locationId: string | null;
  locationLabel: string | null;
  locationAddress: string | null;
  locationLatitude: number | null;
  locationLongitude: number | null;
  groupId: string | null;
  groupLabel: string | null;
  groupIcon: string | null;
  label: string;
  code: string;
  description: string;
  imageId: string | null;
  tags: string[];
  unrestricted: boolean;
  online: number;
  path: PathCrumb[];
  meta: { [key: string]: string };
  modelStatuses: ModelStatusInfos[];
  status: DeviceStatusDetails;
  connectivity: DeviceConnectivityDetails;
  alerts: DeviceOrganisationAlert[];
  worstAlert: DeviceOrganisationAlert | null;
  subgroupings: SubgroupingInfos[];

  constructor(params: DeviceOrganisationInfosDTO) {
    this.id = params.id;
    this.deviceId = params.deviceId;
    this.manufacturerId = params.manufacturerId;
    this.manufacturerLabel = params.manufacturerLabel;
    this.latitude = params.latitude;
    this.longitude = params.longitude;
    this.articleId = params.articleId;
    this.articleLabel = params.articleLabel;
    this.articleCode = params.articleCode;
    this.modelId = params.modelId;
    this.modelLabel = params.modelLabel;
    this.ownerId = params.ownerId;
    this.ownerLabel = params.ownerLabel;
    this.ownerAddress = params.ownerAddress ? new Address(params.ownerAddress) : null;
    this.organisationId = params.organisationId;
    this.managerId = params.managerId;
    this.managerName = params.managerName;
    this.locationId = params.locationId;
    this.locationLabel = params.locationLabel;
    this.locationAddress = params.locationAddress;
    this.locationLatitude = params.locationLatitude;
    this.locationLongitude = params.locationLongitude;
    this.groupId = params.groupId;
    this.groupLabel = params.groupLabel;
    this.groupIcon = params.groupIcon;
    this.label = params.label;
    this.code = params.code;
    this.description = params.description;
    this.imageId = params.imageId;
    this.tags = params.tags.slice();
    this.unrestricted = params.unrestricted;
    this.online = params.online;
    this.path = params.path.map(dto => new PathCrumb({ ...dto })).sort((a, b) => b.index - a.index);
    this.meta = { ...params.meta };
    this.modelStatuses = params.modelStatuses.map(dto => new ModelStatusInfos(dto));
    this.status = new DeviceStatusDetails(params.status);
    this.connectivity = new DeviceConnectivityDetails(params.connectivity);
    this.alerts = params.alerts.map(dto => new DeviceOrganisationAlert(dto));
    this.worstAlert = params.worstAlert != null ?
      new DeviceOrganisationAlert(params.worstAlert) : null;
    this.subgroupings = params.subgroupings.map(dto => new SubgroupingInfos(dto));
  }
}

export interface DeviceOrganisationInfosDTO {
  id: string;
  deviceId: string;
  manufacturerId: string;
  manufacturerLabel: string;
  latitude: number | null;
  longitude: number | null;
  articleId: string;
  articleLabel: string;
  articleCode: string;
  modelId: string;
  modelLabel: string;
  ownerId: string | null;
  ownerLabel: string | null;
  ownerAddress?: AddressDTO | null;
  organisationId: string;
  managerId: string | null;
  managerName: string | null;
  locationId: string | null;
  locationLabel: string | null;
  locationAddress: string | null;
  locationLatitude: number | null;
  locationLongitude: number | null;
  groupId: string | null;
  groupLabel: string | null;
  groupIcon: string | null;
  label: string;
  code: string;
  description: string;
  imageId: string | null;
  tags: string[];
  unrestricted: boolean;
  online: number;
  path: PathCrumbDTO[];
  meta: { [key: string]: string };
  modelStatuses: ModelStatusInfosDTO[];
  status: DeviceStatusDetailsDTO;
  connectivity: DeviceConnectivityDetailsDTO;
  alerts: DeviceOrganisationAlertDTO[];
  worstAlert: DeviceOrganisationAlertDTO | null;
  subgroupings: SubgroupingInfos[];
}

export interface DeviceOrganisationFilters {
  locationId?: string | null;
  otherLocationId?: string | null;
  groupId?: string | null;
  otherGroupId?: string | null;
  root?: boolean | null;
  unrestricted?: boolean | null;
  modelsIds?: string[] | null;
  deviceOrganisationsIds?: string[] | null;
  otherDeviceOrganisationsIds?: string[] | null;
  search?: string | null;
  entityType?: EntityType | null;
  entitiesIds?: string[] | null;
  // Pagination d'une liste chargée par blocs (spec des tables virtuelles, chapitre backend : D13, D14, D16, D36). Le
  // backend ne les lit pas encore. Sans `skip` ni `take`, toute la liste.
  skip?: number | null;
  take?: number | null;
  // Les colonnes du tri, le groupe d'abord, et le sens de chacune dans le même ordre.
  sortBy?: string[] | null;
  sortDesc?: boolean[] | null;
  // Seulement les équipements déjà vus (« Connected only » en mode serveur).
  seenOnly?: boolean | null;
}