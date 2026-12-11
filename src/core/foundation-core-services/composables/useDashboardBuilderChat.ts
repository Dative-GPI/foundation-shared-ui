import { onUnmounted, ref } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";
import { type ChatbotEvent, ChatbotEventType } from "@dative-gpi/foundation-shared-components/models";
import { getError } from "@dative-gpi/foundation-shared-components/utils";
import { ChatMessageRole } from "@dative-gpi/foundation-shared-domain/enums";
import {
  type ChatSessionEvent,
  ChatSessionEventType,
  type DashboardBuilderContents,
  DashboardBuilderContentsType,
  type DashboardBuilderDashboardDTO,
  type DashboardBuilderDashboardReadyContents
} from "@dative-gpi/foundation-core-domain/models";

import { useChatSessionMessages, useCreateChatSessionMessage } from "./services/useChatSessionMessages";
import { useChatSessionsHub, useCreateChatSession } from "./services/useChatSessions";
import { DASHBOARD_BUILDERS } from "../config/literals";

export const useDashboardBuilderChat = () => {
  const { $tr } = useTranslationsProvider();
  const { create: createChatSession } = useCreateChatSession();
  const { create: createChatSessionMessage } = useCreateChatSessionMessage();
  const { getMany: getChatSessionMessages } = useChatSessionMessages();
  const { connected, connect, disconnect } = useChatSessionsHub();

  const chatSessionId = ref<string | null>(null);
  const events = ref<ChatbotEvent[]>([]);
  const dashboard = ref<DashboardBuilderDashboardDTO | null>(null);
  // Label of the first dashboard produced, like the session label on the back end: never overwritten.
  const label = ref<string | null>(null);
  const thinking = ref(false);

  // Not a `ref`: the timer is not render state.
  let inactivityTimeout: ReturnType<typeof setTimeout> | null = null;

  const stopThinking = () => {
    thinking.value = false;
    if (inactivityTimeout !== null) {
      clearTimeout(inactivityTimeout);
      inactivityTimeout = null;
    }
  };

  // Restarted on every sign of engine activity: control is only given back after a long silence.
  const startThinking = () => {
    thinking.value = true;
    if (inactivityTimeout !== null) {
      clearTimeout(inactivityTimeout);
    }
    inactivityTimeout = setTimeout(stopThinking, DASHBOARD_BUILDERS.INACTIVITY_TIMEOUT_MS);
  };

  const toChatbotEvent = (content: DashboardBuilderContents | null, fromUser: boolean, timestamp: number): ChatbotEvent | null => {
    switch (content?.type) {
      case DashboardBuilderContentsType.Text:
        return {
          type: fromUser ? ChatbotEventType.UserMessage : ChatbotEventType.BotMessage,
          content: content.content,
          timestamp
        };
      case DashboardBuilderContentsType.ToolCall:
        return {
          type: ChatbotEventType.BotToolMessage,
          content: $tr(`page.analysis.tool.${content.name.replace(/_/g, "-")}`, DASHBOARD_BUILDERS.TOOL_LABELS[content.name] ?? content.name),
          timestamp
        };
      case DashboardBuilderContentsType.DashboardReady:
        return {
          type: ChatbotEventType.Custom,
          customType: DASHBOARD_BUILDERS.DASHBOARD_READY,
          payload: content,
          timestamp
        };
      case DashboardBuilderContentsType.TurnFailed: {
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

    if (event.content?.type === DashboardBuilderContentsType.DashboardReady) {
      dashboard.value = event.content.dashboard;
      if (!label.value && event.content.label) {
        label.value = event.content.label;
      }
    }

    // An assistant text or a failure ends the turn; any other event means the engine is still working.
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
      .filter((content): content is DashboardBuilderDashboardReadyContents => content?.type === DashboardBuilderContentsType.DashboardReady);
    dashboard.value = dashboardReadies[dashboardReadies.length - 1]?.dashboard ?? null;
    label.value = dashboardReadies.find(content => !!content.label)?.label ?? null;

    const lastMessage = messages[messages.length - 1];
    const turnEnded = !lastMessage
      || (lastMessage.role === ChatMessageRole.Assistant && lastMessage.content?.type === DashboardBuilderContentsType.Text)
      || lastMessage.content?.type === DashboardBuilderContentsType.TurnFailed;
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
        content: $tr("page.analysis.send-error", "Your message could not be sent. Please try again."),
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
