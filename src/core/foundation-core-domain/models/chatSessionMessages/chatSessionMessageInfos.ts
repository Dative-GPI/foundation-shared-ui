import type { ChatMessageRole } from "@dative-gpi/foundation-shared-domain/enums";
import { isoToEpoch } from "@dative-gpi/foundation-shared-domain/tools";

import { type ChatSessionContents, type ChatSessionContentsDTO, ChatSessionContentsType, ChatSessionDashboardReadyContents } from "./chatSessionContents";

export class ChatSessionMessageInfos {
  id: string;
  chatSessionId: string;
  index: number;
  role: ChatMessageRole;
  toolName: string | null;
  content: ChatSessionContents | null;
  timestamp: number;

  constructor(params: ChatSessionMessageInfosDTO) {
    this.id = params.id;
    this.chatSessionId = params.chatSessionId;
    this.index = params.index;
    this.role = params.role;
    this.toolName = params.toolName ?? null;
    this.content = params.content?.type === ChatSessionContentsType.DashboardReady
      ? new ChatSessionDashboardReadyContents(params.content)
      : params.content ?? null;
    this.timestamp = isoToEpoch(params.timestamp);
  }
}

export interface ChatSessionMessageInfosDTO {
  id: string;
  chatSessionId: string;
  index: number;
  role: ChatMessageRole;
  toolName?: string | null;
  content?: ChatSessionContentsDTO | null;
  timestamp: string;
}

export interface ChatSessionMessageFilters {
  chatSessionId: string;
}
