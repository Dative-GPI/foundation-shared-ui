import type { AlertStatus, Criticity } from "@dative-gpi/foundation-shared-domain/enums";
import { isoToEpoch } from "@dative-gpi/foundation-shared-domain/tools";

export class DeviceOrganisationAlert {
    id: string;
    label: string;
    status: AlertStatus;
    criticity: Criticity;
    sourceTimestamp: number | null;
    enqueuedTimestamp: number | null;
    actualTimestamp: number;

  constructor(params: DeviceOrganisationAlertDTO) {
    this.id = params.id;
    this.label = params.label;
    this.status = params.status;
    this.criticity = params.criticity;
    this.sourceTimestamp = params.sourceTimestamp ? isoToEpoch(params.sourceTimestamp) : null;
    this.enqueuedTimestamp = params.enqueuedTimestamp ? isoToEpoch(params.enqueuedTimestamp) : null;
    this.actualTimestamp =  isoToEpoch(params.actualTimestamp);
  }
}

export interface DeviceOrganisationAlertDTO {
  id: string;
  label: string;
  status: AlertStatus;
  criticity: Criticity;
  sourceTimestamp?: string | null;
  enqueuedTimestamp?: string | null;
  actualTimestamp: string;
}