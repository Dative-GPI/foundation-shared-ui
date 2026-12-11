import type { ChatSessionType } from "@dative-gpi/foundation-shared-domain/enums";
import { isoToEpoch } from "@dative-gpi/foundation-shared-domain/tools";

export class ChatSessionInfos {
  id: string;
  type: ChatSessionType;
  // Label of the first dashboard produced, never overwritten.
  label: string | null;
  description: string | null;
  userId: string | null;
  creationDate: number;

  constructor(params: ChatSessionInfosDTO) {
    this.id = params.id;
    this.type = params.type;
    this.label = params.label ?? null;
    this.description = params.description ?? null;
    this.userId = params.userId ?? null;
    this.creationDate = isoToEpoch(params.creationDate);
  }
}

export interface ChatSessionInfosDTO {
  id: string;
  type: ChatSessionType;
  label?: string | null;
  description?: string | null;
  userId?: string | null;
  creationDate: string;
}

export interface ChatSessionFilters {
  userId?: string | null;
  type?: ChatSessionType | null;
}
