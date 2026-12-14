import { onUnmounted, ref } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";
import { type ChatbotEvent, ChatbotEventType } from "@dative-gpi/foundation-shared-components/models";
import { getError } from "@dative-gpi/foundation-shared-components/utils";
import { ChatMessageRole } from "@dative-gpi/foundation-shared-domain/enums";
import {
  type ChatSessionContents,
  ChatSessionContentsType,
  type ChatSessionDashboardReadyContents,
  type ChatSessionEvent,
  ChatSessionEventType,
  type DashboardBuilderDashboard
} from "@dative-gpi/foundation-core-domain/models";

import { useChatSessionMessages, useChatSessionsHub, useCreateChatSession, useCreateChatSessionMessage } from "@dative-gpi/foundation-core-services/composables";
import { ChatbotCustomType } from "@dative-gpi/foundation-core-components/utils";
import { INACTIVITY_TIMEOUT_MS, TOOL_LABELS } from "@dative-gpi/foundation-core-components/utils/dashboardBuilders";

export const useDashboardBuilderChat = () => {
  const { $tr } = useTranslationsProvider();
  const { create: createChatSession } = useCreateChatSession();
  const { create: createChatSessionMessage } = useCreateChatSessionMessage();
  const { getMany: getChatSessionMessages } = useChatSessionMessages();
  const { connected, connect, disconnect } = useChatSessionsHub();

  const chatSessionId = ref<string | null>(null);
  const events = ref<ChatbotEvent[]>([]);
  const dashboard = ref<DashboardBuilderDashboard | null>(null);
  // Label of the first dashboard produced, like the session label on the back end: never overwritten.
  const label = ref<string | null>(null);
  const thinking = ref(false);

  let inactivityTimeout: ReturnType<typeof setTimeout> | null = null;

  const stopThinking = () => {
    thinking.value = false;
    if (inactivityTimeout !== null) {
      clearTimeout(inactivityTimeout);
      inactivityTimeout = null;
    }
  };

  const startThinking = () => {
    thinking.value = true;
    if (inactivityTimeout !== null) {
      clearTimeout(inactivityTimeout);
    }
    inactivityTimeout = setTimeout(stopThinking, INACTIVITY_TIMEOUT_MS);
  };

  const toChatbotEvent = (content: ChatSessionContents | null, fromUser: boolean, timestamp: number): ChatbotEvent | null => {
    switch (content?.type) {
      case ChatSessionContentsType.Text:
        return {
          type: fromUser ? ChatbotEventType.UserMessage : ChatbotEventType.BotMessage,
          content: content.content,
          timestamp
        };
      case ChatSessionContentsType.ToolCall:
        return {
          type: ChatbotEventType.BotToolMessage,
          content: $tr(`ui.dashboard-builder-chat.tool.${content.name.replace(/_/g, "-")}`, TOOL_LABELS[content.name] ?? content.name),
          timestamp
        };
      case ChatSessionContentsType.DashboardReady:
        return {
          type: ChatbotEventType.Custom,
          customType: ChatbotCustomType.DashboardReady,
          payload: content,
          timestamp
        };
      case ChatSessionContentsType.TurnFailed: {
        const error = getError(content.code);
        return {
          type: ChatbotEventType.BotMessage,
          content: $tr(error.code, error.default),
          timestamp
        };
      }
      default:
        return null;
    }
  };

  const onEvent = (event: ChatSessionEvent) => {
    const chatbotEvent = toChatbotEvent(event.content, event.type === ChatSessionEventType.UserMessage, Date.now());
    if (chatbotEvent) {
      events.value.push(chatbotEvent);
    }

    if (event.content?.type === ChatSessionContentsType.DashboardReady) {
      dashboard.value = event.content.dashboard;
      if (!label.value && event.content.label) {
        label.value = event.content.label;
      }
    }

    if (event.type === ChatSessionEventType.AssistantText || event.type === ChatSessionEventType.TurnFailed) {
      stopThinking();
    }
    else {
      startThinking();
    }
  };

  const load = async (id: string) => {
    const messages = (await getChatSessionMessages({ chatSessionId: id })).value;

    events.value = messages
      .map(message => toChatbotEvent(message.content, message.role === ChatMessageRole.User, message.timestamp))
      .filter((chatbotEvent): chatbotEvent is ChatbotEvent => chatbotEvent !== null);

    const dashboardReadies = messages
      .map(message => message.content)
      .filter((content): content is ChatSessionDashboardReadyContents => content?.type === ChatSessionContentsType.DashboardReady);
    dashboard.value = dashboardReadies[dashboardReadies.length - 1]?.dashboard ?? null;
    label.value = dashboardReadies.find(content => !!content.label)?.label ?? null;

    const lastMessage = messages[messages.length - 1];
    const turnEnded = !lastMessage
      || (lastMessage.role === ChatMessageRole.Assistant && lastMessage.content?.type === ChatSessionContentsType.Text)
      || lastMessage.content?.type === ChatSessionContentsType.TurnFailed;
    if (turnEnded) {
      stopThinking();
    }
  };

  const attach = async (id: string) => {
    await connect(id, onEvent, () => load(id));
    chatSessionId.value = id;
  };

  const reset = async () => {
    await disconnect();
    stopThinking();
    chatSessionId.value = null;
    events.value = [];
    dashboard.value = null;
    label.value = null;
  };

  const open = async (id: string) => {
    await reset();
    await attach(id);
    await load(id);
  };

  const submit = async (text: string): Promise<boolean> => {
    const prompt = text.trim();
    if (!prompt) {
      return false;
    }

    startThinking();
    try {
      if (!chatSessionId.value) {
        const chatSession = await createChatSession({});
        await attach(chatSession.value.id);
      }
      await createChatSessionMessage({ chatSessionId: chatSessionId.value!, text: prompt });
      return true;
    }
    catch {
      stopThinking();
      events.value.push({
        type: ChatbotEventType.BotMessage,
        content: $tr("ui.dashboard-builder-chat.send-error", "Your message could not be sent. Please try again."),
        timestamp: Date.now()
      });
      return false;
    }
  };

  onUnmounted(() => {
    stopThinking();
  });

  return {
    chatSessionId,
    connected,
    events,
    dashboard,
    label,
    thinking,
    open,
    reset,
    submit
  };
};
