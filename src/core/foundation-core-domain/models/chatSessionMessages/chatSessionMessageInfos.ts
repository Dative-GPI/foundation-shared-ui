import type { ChatMessageRole } from "@dative-gpi/foundation-shared-domain/enums";
import { isoToEpoch } from "@dative-gpi/foundation-shared-domain/tools";

import type { DashboardBuilderContents } from "../dashboardBuilders";

export class ChatSessionMessageInfos {
  id: string;
  chatSessionId: string;
  index: number;
  role: ChatMessageRole;
  toolName: string | null;
  content: DashboardBuilderContents | null;
  timestamp: number;

  constructor(params: ChatSessionMessageInfosDTO) {
    this.id = params.id;
    this.chatSessionId = params.chatSessionId;
    this.index = params.index;
    this.role = params.role;
    this.toolName = params.toolName ?? null;
    this.content = params.content ?? null;
    this.timestamp = isoToEpoch(params.timestamp);
  }
}

export interface ChatSessionMessageInfosDTO {
  id: string;
  chatSessionId: string;
  index: number;
  role: ChatMessageRole;
  toolName?: string | null;
  content?: DashboardBuilderContents | null;
  timestamp: string;
}

export interface ChatSessionMessageFilters {
  chatSessionId: string;
}
