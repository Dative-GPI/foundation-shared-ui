import { urlFactory } from "./urlFactory";

export const CORE_URL = urlFactory(organisationId => `/api/foundation/core/v1/organisations/${encodeURIComponent(organisationId)}`);
// The gateway forwards `/api/nlp/{**catch-all}` as is to the NLP service: no `foundation` segment.
export const NLP_URL = urlFactory(organisationId => `/api/nlp/v1/organisations/${encodeURIComponent(organisationId)}`);
export const NLP_HUBS_URL = urlFactory(organisationId => `/api/nlp/hubs/v1/organisations/${encodeURIComponent(organisationId)}`);
export const HUBS_URL = urlFactory(organisationId => `/api/foundation/hubs/v1/organisations/${encodeURIComponent(organisationId)}`);
export const DATA_URL = "/api/foundation/data";