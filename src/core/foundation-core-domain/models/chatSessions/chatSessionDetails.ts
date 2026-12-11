import { ChatSessionInfos, type ChatSessionInfosDTO } from "./chatSessionInfos";

export class ChatSessionDetails extends ChatSessionInfos {
  constructor(params: ChatSessionDetailsDTO) {
    super(params);
  }
}

export interface ChatSessionDetailsDTO extends ChatSessionInfosDTO {
}

// No field: the session type is set by the back end.
export type CreateChatSessionDTO = Record<string, never>;
