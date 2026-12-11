import type { DashboardBuilderContents } from "../dashboardBuilders";

export class ChatSessionEvent {
  type: ChatSessionEventType;
  content: DashboardBuilderContents | null;

  constructor(params: ChatSessionEventDTO) {
    this.type = params.type;
    this.content = params.content ?? null;
  }
}

export interface ChatSessionEventDTO {
  type: ChatSessionEventType;
  content?: DashboardBuilderContents | null;
}

/** Mirror of `ChatEventTypes` on the back end: every new `ChatEvent` must be added here. */
export enum ChatSessionEventType {
  UserMessage = "user_message",
  AssistantText = "assistant_text",
  ToolCall = "tool_call",
  ToolResult = "tool_result",
  DashboardReady = "dashboard_ready",
  TurnFailed = "turn_failed"
}
