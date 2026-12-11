import { ComposableFactory, ServiceFactory } from "@dative-gpi/bones-ui/core";
import {
  ChatSessionMessageDetails,
  type ChatSessionMessageDetailsDTO,
  type ChatSessionMessageFilters,
  ChatSessionMessageInfos,
  type ChatSessionMessageInfosDTO,
  type CreateChatSessionMessageDTO
} from "@dative-gpi/foundation-core-domain/models";

import { CHAT_SESSION_MESSAGES_URL } from "../../config/urls";

const ChatSessionMessageServiceFactory = new ServiceFactory<ChatSessionMessageDetailsDTO, ChatSessionMessageDetails>("chatSessionMessage", ChatSessionMessageDetails).create(factory => factory.build(
  factory.addNotify(),
  factory.addGetMany<ChatSessionMessageInfosDTO, ChatSessionMessageInfos, ChatSessionMessageFilters>(CHAT_SESSION_MESSAGES_URL, ChatSessionMessageInfos),
  factory.addCreate<CreateChatSessionMessageDTO>(CHAT_SESSION_MESSAGES_URL)
));

export const useChatSessionMessages = ComposableFactory.getMany(ChatSessionMessageServiceFactory);
export const useCreateChatSessionMessage = ComposableFactory.create(ChatSessionMessageServiceFactory);
