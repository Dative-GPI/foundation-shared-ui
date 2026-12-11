import { ChatSessionMessageInfos, type ChatSessionMessageInfosDTO } from "./chatSessionMessageInfos";

export class ChatSessionMessageDetails extends ChatSessionMessageInfos {
  constructor(params: ChatSessionMessageDetailsDTO) {
    super(params);
  }
}

export interface ChatSessionMessageDetailsDTO extends ChatSessionMessageInfosDTO {
}

export interface CreateChatSessionMessageDTO {
  chatSessionId: string;
  text: string;
}
