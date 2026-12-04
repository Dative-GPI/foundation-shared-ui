import type { OrganisationDetailsDTO, OrganisationInfosDTO } from "@dative-gpi/foundation-shared-domain/models";
import { DashboardType } from "@dative-gpi/foundation-shared-domain/enums";

export const ORGANISATIONS: OrganisationInfosDTO[] = [{
    id: "1",
    imageId: "1",
    label: "Organisation",
    userOrganisationsCount: 15,
    adminId: null,
    adminName: null
},
{
    id: "2",
    imageId: "1",
    label: "Dative",
    userOrganisationsCount: 145,
    adminId: null,
    adminName: null
},
{
    id: "3",
    imageId: "1",
    label: "Bongard",
    userOrganisationsCount: 7,
    adminId: null,
    adminName: null
},
{
    id: "4",
    imageId: "1",
    label: "Organisation 4",
    userOrganisationsCount: 4,
    adminId: null,
    adminName: null
},
{
    id: "5",
    imageId: "1",
    label: "Organisation 5",
    userOrganisationsCount: 9,
    adminId: null,
    adminName: null
}];

export const ORGANISATION_DATIVE: OrganisationDetailsDTO = {
    id: "dative",
    imageId: "1",
    label: "Dative",
    userOrganisationsCount: 145,
    adminId: null,
    adminName: null,
    organisationTypeId: "1",
    currentUserOrganisationId: "1",
    code: "dative",
    mainDashboardId: null,
    mainDashboardType: DashboardType.None,
    description: "Dative",
    locationsCount: 3,
    groupsCount: 4,
    deviceOrganisationsCount: 12,
    alertsCount: 2,
    permissions: []
};
