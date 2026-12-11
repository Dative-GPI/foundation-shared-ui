import { onUnmounted, ref } from "vue";
import * as signalR from "@microsoft/signalr";

import { ComposableFactory, ServiceFactory } from "@dative-gpi/bones-ui/core";
import { useAppAuthToken } from "@dative-gpi/foundation-shared-services/composables";
import { HUBS } from "@dative-gpi/foundation-shared-services/config";
import {
  ChatSessionDetails,
  type ChatSessionDetailsDTO,
  ChatSessionEvent,
  type ChatSessionEventDTO,
  type ChatSessionFilters,
  ChatSessionInfos,
  type ChatSessionInfosDTO,
  type CreateChatSessionDTO
} from "@dative-gpi/foundation-core-domain/models";

import { CHAT_SESSION_URL, CHAT_SESSIONS_HUB_URL, CHAT_SESSIONS_URL } from "../../config/urls";

const ChatSessionServiceFactory = new ServiceFactory<ChatSessionDetailsDTO, ChatSessionDetails>("chatSession", ChatSessionDetails).create(factory => factory.build(
  factory.addNotify(),
  factory.addGet(CHAT_SESSION_URL),
  factory.addGetMany<ChatSessionInfosDTO, ChatSessionInfos, ChatSessionFilters>(CHAT_SESSIONS_URL, ChatSessionInfos),
  factory.addCreate<CreateChatSessionDTO>(CHAT_SESSIONS_URL),
  factory.addRemove(CHAT_SESSION_URL)
));

export const useChatSession = ComposableFactory.get(ChatSessionServiceFactory);
export const useChatSessions = ComposableFactory.getMany(ChatSessionServiceFactory);
export const useCreateChatSession = ComposableFactory.create(ChatSessionServiceFactory);
export const useRemoveChatSession = ComposableFactory.remove(ChatSessionServiceFactory);

/**
 * Real-time stream of a chat session.
 *
 * No `HubFactory` here: its events only carry an id, then read again through the service,
 * whereas the NLP hub events carry the whole turn. Its settings are reused though:
 * token, log level, automatic reconnect and subscription through `Subscribe`.
 */
export const useChatSessionsHub = () => {
  const { authToken } = useAppAuthToken();

  const connected = ref(false);

  // Not a `ref`: the connection is not render state.
  let connection: signalR.HubConnection | null = null;

  const disconnect = async () => {
    if (!connection) {
      return;
    }
    // Detached before `stop()` so that a late `onclose` does not affect a newer connection.
    const current = connection;
    connection = null;
    connected.value = false;
    await current.stop();
  };

  /**
   * Opens the session stream, closing the previous one. The hub replays nothing:
   * `onReconnected` must resync what was missed while disconnected.
   */
  const connect = async (chatSessionId: string, onEvent: (event: ChatSessionEvent) => void, onReconnected: () => void) => {
    await disconnect();

    const hub = new signalR.HubConnectionBuilder()
      .withUrl(CHAT_SESSIONS_HUB_URL(), {
        accessTokenFactory: () => authToken.value ?? ""
      })
      .configureLogging(signalR.LogLevel.Warning)
      .withAutomaticReconnect()
      .build();

    hub.on(HUBS.CHAT_SESSION_EVENT, (dto: ChatSessionEventDTO) => onEvent(new ChatSessionEvent(dto)));
    hub.onreconnecting(() => {
      connected.value = false;
    });
    hub.onreconnected(async () => {
      // Reconnecting opens a new server-side connection: the group subscription must be done again.
      await hub.invoke(HUBS.SUBSCRIBE, chatSessionId);
      connected.value = true;
      onReconnected();
    });
    hub.onclose(() => {
      connected.value = false;
    });

    await hub.start();
    await hub.invoke(HUBS.SUBSCRIBE, chatSessionId);

    connection = hub;
    connected.value = true;
  };

  onUnmounted(() => {
    disconnect();
  });

  return {
    connected,
    connect,
    disconnect
  };
};
