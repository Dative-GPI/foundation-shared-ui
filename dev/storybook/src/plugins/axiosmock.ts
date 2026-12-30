import MockAdapter from "axios-mock-adapter";

import { ServiceFactory } from "@dative-gpi/bones-ui";
import { useDateExpression } from "@dative-gpi/foundation-shared-services/composables";
import type { AlertInfosDTO } from "@dative-gpi/foundation-core-domain/models";

import { AUTHTOKENS, CUSTOMPROPERTIES, CONNECTIVITYSCENARIOS, PLAYLISTS, SCENARIOORGANISATIONS, SCENARIOORGANISATIONTYPES, CUSTOMPROPERTYVALUES, DASHBOARDEXPLORERELEMENTS, DASHBOARDORGANISATIONS, DASHBOARDORGANISATIONTYPES, DASHBOARDSHALLOWS, DEVICEEXPLORERELEMENTS, DEVICEORGANISATIONS, FOLDERS, GROUPINGS, GROUPS, IMAGES, LANGUAGES, USERORGANISATIONTABLES, TIMEZONES, TRANSLATIONS, ORGANISATIONS, ROLEORGANISATIONS, ROLEORGANISATIONTYPES, LOCATIONS, MANUFACTURERS, USERORGANISATIONS, ORGANISATIONTYPES, MODELS, DATACATEGORIES, DATADEFINITIONS, ALERTS, COMMENTS, CHARTORGANISATIONS, CHARTORGANISATIONTYPES, SERVICEACCOUNTORGANISATIONS, CURRENT_USERORGANISATION, LEGAL_INFORMATIONS, SUBGROUPINGS, CURRENT_CHATBUDGET, CURRENT_USER, ORGANISATION_DATIVE, MODELSTATUSES, SINGLE_MODELSTATUSES, MANY_ALERTS } from "@/mocks";

const mock = new MockAdapter((ServiceFactory.http as any), { delayResponse: 200 });

const generateRegExp = (endpoint: string) => {
    const escapedEndpoint = endpoint.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // Escape special characters
    return new RegExp(`^${escapedEndpoint}(\\?.+)?$`);
};

export const onGetWithRegex = (endpoint: string, data: any) => {
    const regex = generateRegExp(endpoint);
    mock.onGet(regex).reply(200, data);
};

// Les serveurs simulés en place, par URL (`/api/simulator/...`). Un simulateur calcule chaque réponse et choisit son délai.
// `signal` lui dit qu'une requête est annulée : axios-mock-adapter n'en tient pas compte.
type SimulatedReply = (url: string, signal: AbortSignal | null) => Promise<{ status: number; data: unknown; headers: Record<string, string> }>;
const simulatedReplies = new Map<string, SimulatedReply>();

// Les URL demandées en GET depuis l'ouverture de Storybook, pour qu'une story vérifie ce qu'une liste envoie.
export const requestedUrls = (pattern: RegExp): string[] => mock.history.get.map((request) => request.url ?? "").filter((url) => pattern.test(url));

export const onSimulatedGet = (endpoint: string, reply: SimulatedReply) => {
    simulatedReplies.set(endpoint, reply);
};

// Les réglages de table des simulateurs, par code : la mise à jour les enregistre, comme le ferait le serveur. Une table
// revient donc telle que l'utilisateur l'a laissée, jusqu'au rechargement de la page.
const simulatedTables = new Map<string, any>();

export const onSimulatedTable = (code: string, table: any) => {
    if (!simulatedTables.has(code)) {
        simulatedTables.set(code, table);
    }
};

export function mockApp() {
    onGetWithRegex("/api/foundation/shared/v1/translations/fr-FR", TRANSLATIONS);
    onGetWithRegex("/api/foundation/shared/v1/time-zones", TIMEZONES);
    onGetWithRegex("/api/foundation/shared/v1/organisations", ORGANISATIONS);
    onGetWithRegex("/api/foundation/shared/v1/languages", LANGUAGES);
    onGetWithRegex("/api/foundation/shared/v1/legal-informations/current", LEGAL_INFORMATIONS);

    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisations", DASHBOARDORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-shallows", DASHBOARDSHALLOWS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisation-types", DASHBOARDORGANISATIONTYPES);

    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisations/1", DASHBOARDORGANISATIONS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisations/2", DASHBOARDORGANISATIONS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisations/3", DASHBOARDORGANISATIONS[2]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-shallows/1", DASHBOARDSHALLOWS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-shallows/2", DASHBOARDSHALLOWS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-shallows/3", DASHBOARDSHALLOWS[2]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisation-types/1", DASHBOARDORGANISATIONTYPES[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisation-types/2", DASHBOARDORGANISATIONTYPES[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-organisation-types/3", DASHBOARDORGANISATIONTYPES[2]);
    // Les équipements, comme l'API prévue pour les listes chargées par blocs (spec des tables virtuelles, chapitre
    // backend) : cherchés (`search`), filtrés (`modelsIds`), triés (`sortBy`, `sortDesc`, des listes) et paginés
    // (`skip`, `take`), et leur nombre avec les mêmes filtres. Sans `skip` ni `take`, toute la liste, comme aujourd'hui.
    const DEVICES_URL = /^\/api\/foundation\/core\/v1\/organisations\/dative\/device-organisations(\?.+)?$/;
    const DEVICES_COUNT_URL = /^\/api\/foundation\/core\/v1\/organisations\/dative\/device-organisations\/count(\?.+)?$/;
    // Les stories de la liste des équipements en demandent 500 par ce lieu : de quoi voir défiler, filtrer et trier une
    // vraie liste. Les autres stories gardent les quatre équipements des mocks. Un équipement sur trois a deux statuts
    // sans `groupBy` de plus (une page de trois statuts, puis ses statuts groupés), un sur trois n'a que trois statuts
    // sans `groupBy` (une seule page, sans flèches).
    const MANY_DEVICES_LOCATION = "storybook-500-devices";
    const MANY_DEVICES = Array.from({ length: 500 }, (_, index) => {
        const device: any = DEVICEORGANISATIONS[index % DEVICEORGANISATIONS.length];
        const modelStatuses = [
            device.modelStatuses,
            [...device.modelStatuses, ...SINGLE_MODELSTATUSES],
            [MODELSTATUSES[0], ...SINGLE_MODELSTATUSES]
        ][index % 3];
        return { ...device, id: `generated-${index + 1}`, label: `Device ${index + 1}`, code: `98${String(index + 1).padStart(4, "0")}`, modelStatuses };
    });
    const devicesOf = (url: string) => {
        const params = new URLSearchParams(url.split("?")[1] ?? "");
        const listOf = (name: string) => {
            const values: string[] = [];
            params.forEach((value, key) => {
                if (key.startsWith(`${name}[`)) {
                    values.push(value);
                }
            });
            return values;
        };
        const search = params.get("search")?.toLowerCase() ?? null;
        const modelsIds = listOf("modelsIds");
        const sortBy = listOf("sortBy");
        const sortDesc = listOf("sortDesc");
        const source = params.get("locationId") === MANY_DEVICES_LOCATION ? MANY_DEVICES : DEVICEORGANISATIONS;
        const devices = source.filter((device: any) =>
            (search == null || device.label.toLowerCase().includes(search) || device.code.toLowerCase().includes(search))
            && (modelsIds.length === 0 || modelsIds.includes(device.modelId)));
        return { params, devices: sortBy.length === 0 ? devices : [...devices].sort((a: any, b: any) => {
            for (let index = 0; index < sortBy.length; index++) {
                const result = String(a[sortBy[index]] ?? "").localeCompare(String(b[sortBy[index]] ?? ""), "und", { numeric: true });
                if (result !== 0) {
                    return sortDesc[index] === "true" ? -result : result;
                }
            }
            return 0;
        }) };
    };
    mock.onGet(DEVICES_COUNT_URL).reply((config) => [200, devicesOf(config.url!).devices.length]);
    mock.onGet(DEVICES_URL).reply((config) => {
        const { params, devices } = devicesOf(config.url!);
        const skip = Number(params.get("skip") ?? 0);
        const take = params.has("take") ? Number(params.get("take")) : devices.length;
        return [200, devices.slice(skip, skip + take)];
    });
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/device-organisations/1", DEVICEORGANISATIONS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/device-organisations/2", DEVICEORGANISATIONS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/device-organisations/3", DEVICEORGANISATIONS[2]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/folders", FOLDERS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/folders/1", FOLDERS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/folders/2", FOLDERS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/folders/3", FOLDERS[2]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/folders/6", FOLDERS[5]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/folders/7", FOLDERS[6]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groups", GROUPS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groups/1", GROUPS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groups/2", GROUPS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groupings", GROUPINGS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groupings/1", GROUPINGS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groupings/2", GROUPINGS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/subgroupings", SUBGROUPINGS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/subgroupings/1", SUBGROUPINGS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/subgroupings/2", SUBGROUPINGS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/locations/1", LOCATIONS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/locations/2", LOCATIONS[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/locations/3", LOCATIONS[2]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/models", MODELS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/models/1", MODELS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/models/2", MODELS[1]);

    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/alerts1", USERORGANISATIONTABLES[9]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/authTokens1", USERORGANISATIONTABLES[8]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/chartOrganisations1", USERORGANISATIONTABLES[10]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/chartOrganisationTypes1", USERORGANISATIONTABLES[10]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/charts1", USERORGANISATIONTABLES[10]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/dashboards1", USERORGANISATIONTABLES[6]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/dashboardOrganisationTypes1", USERORGANISATIONTABLES[6]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/dataCategories1", USERORGANISATIONTABLES[10]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/dataDefinitions1", USERORGANISATIONTABLES[12]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/devices1", USERORGANISATIONTABLES[2]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/devices2", USERORGANISATIONTABLES[3]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/folders1", USERORGANISATIONTABLES[7]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/groups1", USERORGANISATIONTABLES[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/locations1", USERORGANISATIONTABLES[1]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/models1", USERORGANISATIONTABLES[13]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/roleOrganisations1", USERORGANISATIONTABLES[14]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/roleOrganisationTypes1", USERORGANISATIONTABLES[14]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/serviceAccountOrganisations1", USERORGANISATIONTABLES[16]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/scenarioOrganisations1", USERORGANISATIONTABLES[15]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/scenarioOrganisationTypes1", USERORGANISATIONTABLES[15]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/users1", USERORGANISATIONTABLES[4]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/users2", USERORGANISATIONTABLES[5]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/connectivityScenarios1", USERORGANISATIONTABLES[17]);
    
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/devicesExplorer1", USERORGANISATIONTABLES[18]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/foldersExplorer1", USERORGANISATIONTABLES[19]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/dashboardsExplorer1", USERORGANISATIONTABLES[21]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisation-tables/subgroupings1", USERORGANISATIONTABLES[20]);


    onGetWithRegex("/api/foundation/core/v1/organisations/dative/custom-properties", CUSTOMPROPERTIES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/custom-property-values/1/1/code", CUSTOMPROPERTYVALUES);

    onGetWithRegex("/api/foundation/core/v1/organisations/dative/chart-organisation-types", CHARTORGANISATIONTYPES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/role-organisation-types", ROLEORGANISATIONTYPES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/chart-organisations", CHARTORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/role-organisations", ROLEORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisations", USERORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/user-organisations/current", CURRENT_USERORGANISATION);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/chat-budgets/current", CURRENT_CHATBUDGET);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/organisation-types", ORGANISATIONTYPES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/data-categories", DATACATEGORIES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/data-definitions", DATADEFINITIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/manufacturers", MANUFACTURERS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/locations", LOCATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/languages", LANGUAGES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/comments", COMMENTS);
    // Les alertes, comme l'API : celles d'une période (`startDate`, `endDate` : une date, ou une expression comme
    // « now - 1w »), acquittées ou non, et dans certains statuts. La page des alertes en demande 400 par ce scénario ; les
    // autres stories gardent les sept alertes des mocks, sans période. En acquitter une la change pour les demandes d'après.
    const ALERTS_URL = /^\/api\/foundation\/core\/v1\/organisations\/dative\/alerts(\?.+)?$/;
    const ALERT_URL = /^\/api\/foundation\/core\/v1\/organisations\/dative\/alerts\/([^/?]+)$/;
    const { convert } = useDateExpression();
    const alerts = new Map([...ALERTS, ...MANY_ALERTS].map(alert => [alert.id, alert]));
    mock.onGet(ALERTS_URL).reply((config) => {
        const params = new URLSearchParams(config.url!.split("?")[1] ?? "");
        const source = params.get("scenarioId") === MANY_ALERTS[0].scenarioId ? MANY_ALERTS : ALERTS;
        const statuses: number[] = [];
        params.forEach((value, key) => key.startsWith("statuses[") && statuses.push(Number(value)));
        const start = params.has("startDate") ? convert(params.get("startDate")!) : -Infinity;
        const end = params.has("endDate") ? convert(params.get("endDate")!) : Infinity;
        return [200, source.map(({ id }) => alerts.get(id)!).filter((alert) => {
            const timestamp = new Date(alert.triggerActualTimestamp!).getTime();
            return timestamp >= start && timestamp <= end
                && (!params.has("acknowledged") || String(alert.acknowledged) === params.get("acknowledged"))
                && (statuses.length === 0 || statuses.includes(alert.currentStatus));
        })];
    });
    const alertOf = (url: string) => alerts.get(decodeURIComponent(url.match(ALERT_URL)![1])) ?? null;
    const detailsOf = (alert: AlertInfosDTO | null) => alert != null
        ? [200, { ...alert, comments: "", description: "" }]
        : [404, "errors.entitynotfound"];
    mock.onGet(ALERT_URL).reply((config) => detailsOf(alertOf(config.url!)));
    mock.onPatch(ALERT_URL).reply((config) => {
        const alert = alertOf(config.url!);
        if (alert != null) {
            alerts.set(alert.id, { ...alert, acknowledged: true, acknowledgingTimestamp: new Date().toISOString() });
        }
        return detailsOf(alertOf(config.url!));
    });
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/groups", GROUPS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/service-account-organisations", SERVICEACCOUNTORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/scenario-organisations", SCENARIOORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/scenario-organisation-types", SCENARIOORGANISATIONTYPES);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/service-account-role-organisations", ROLEORGANISATIONS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/connectivity-scenarios", CONNECTIVITYSCENARIOS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/playlists", PLAYLISTS);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/playlists/playlist1", PLAYLISTS[0]);
    onGetWithRegex("/api/foundation/core/v1/organisations/dative/playlists/playlist2", PLAYLISTS[1]);

    onGetWithRegex("/api/foundation/core/v1/organisations/dative/device-explorer-elements", DEVICEEXPLORERELEMENTS);

    onGetWithRegex("/api/foundation/core/v1/organisations/dative/dashboard-explorer-elements", DASHBOARDEXPLORERELEMENTS);

    // onGetWithRegex("/api/shared/v1/images/1/raw", IMAGES[0].raw);
    onGetWithRegex("/api/foundation/shared/v1/images/1", IMAGES[0]);

    onGetWithRegex("/api/foundation/shared/v1/pats", AUTHTOKENS);

    onGetWithRegex("/api/foundation/shared/v1/users/current", CURRENT_USER);
    onGetWithRegex("/api/foundation/shared/v1/organisations/dative", ORGANISATION_DATIVE);

    // Toute image : les stories passent des ids variés (GUID, 2, 3…) et n'affichent que le blurhash.
    mock.onGet(/^\/api\/foundation\/shared\/v1\/images\/[^/?]+(\?.+)?$/).reply(200, IMAGES[0]);

    // Réglages d'une table (FSDataTable) sans mock dédié : une table vierge, comme pour un
    // utilisateur qui n'a encore rien enregistré. La mise à jour renvoie la table avec les réglages envoyés.
    const TABLE_URL = /^\/api\/foundation\/core\/v1\/organisations\/dative\/user-organisation-tables\/([^/?]+)(\?.+)?$/;
    const codeOf = (url: string) => decodeURIComponent(url.match(TABLE_URL)![1]);
    const tableOf = (url: string) => {
        const code = codeOf(url);
        return simulatedTables.get(code)
            ?? USERORGANISATIONTABLES.find((candidate) => candidate.code === code)
            ?? { id: code, code, mode: null, rowsPerPage: 10, sortByKey: null, sortByOrder: null, columns: [] };
    };
    mock.onGet(TABLE_URL).reply((config) => [200, tableOf(config.url!)]);
    mock.onPost(TABLE_URL).reply((config) => {
        const { mode, rowsPerPage, sortByKey, sortByOrder, columns } = JSON.parse(config.data);
        const table = tableOf(config.url!);
        const updated = {
            ...table, mode, rowsPerPage, sortByKey, sortByOrder,
            columns: table.columns.map((column: any) => ({ ...column, ...columns.find((change: any) => change.columnId === column.columnId) }))
        };
        if (simulatedTables.has(codeOf(config.url!))) {
            simulatedTables.set(codeOf(config.url!), updated);
        }
        return [200, updated];
    });

    // Les serveurs simulés rendent la réponse entière plutôt que `[status, data, headers]` : le délai commun
    // (`delayResponse`) ne s'y ajoute pas. axios-mock-adapter l'accepte, mais ses types ne le disent pas, d'où le `any`.
    mock.onGet(/^\/api\/simulator\//).reply(async (config): Promise<any> => {
        const url = config.url!;
        const reply = simulatedReplies.get(url.split("?")[0]);
        return reply ? { ...await reply(url, (config.signal as AbortSignal | null) ?? null), config } : [404];
    });

    // Dernier recours : une requête sans mock répond 404, et on la nomme pour savoir quoi ajouter ici.
    mock.onAny().reply((config) => {
        console.warn(`[axiosmock] Requête sans mock : ${config.method?.toUpperCase()} ${config.url}`);
        return [404];
    });
}
