import { type ChatSessionContents, type ChatSessionContentsDTO, ChatSessionContentsType, ChatSessionDashboardReadyContents } from "../chatSessionMessages/chatSessionContents";

export class ChatSessionEvent {
  type: ChatSessionEventType;
  content: ChatSessionContents | null;

  constructor(params: ChatSessionEventDTO) {
    this.type = params.type;
    this.content = params.content?.type === ChatSessionContentsType.DashboardReady
      ? new ChatSessionDashboardReadyContents(params.content)
      : params.content ?? null;
  }
}

export interface ChatSessionEventDTO {
  type: ChatSessionEventType;
  content?: ChatSessionContentsDTO | null;
}

export enum ChatSessionEventType {
  UserMessage = "user_message",
  AssistantText = "assistant_text",
  ToolCall = "tool_call",
  ToolResult = "tool_result",
  DashboardReady = "dashboard_ready",
  TurnFailed = "turn_failed"
}
