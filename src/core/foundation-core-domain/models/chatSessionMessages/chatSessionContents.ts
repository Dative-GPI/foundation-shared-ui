import { DashboardBuilderDashboard, type DashboardBuilderDashboardDTO } from "../dashboardBuilders/dashboardBuilderDashboard";

export enum ChatSessionContentsType {
  Text = "text",
  ToolCall = "tool_call",
  ToolResult = "tool_result",
  DashboardReady = "dashboard_ready",
  TurnFailed = "turn_failed"
}

export interface ChatSessionTextContents {
  type: ChatSessionContentsType.Text;
  content: string;
}

export interface ChatSessionToolCallContents {
  type: ChatSessionContentsType.ToolCall;
  callId: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface ChatSessionToolResultContents {
  type: ChatSessionContentsType.ToolResult;
  callId: string;
  name: string;
  result: string;
}

/** `code` is an error code (`errors.*`) translated by the front end. */
export interface ChatSessionTurnFailedContents {
  type: ChatSessionContentsType.TurnFailed;
  code: string;
}

export class ChatSessionDashboardReadyContents {
  type: ChatSessionContentsType.DashboardReady;
  // Next to the dashboard rather than in it: the Dashboard table has no label.
  label: string | null;
  dashboard: DashboardBuilderDashboard;

  constructor(params: ChatSessionDashboardReadyContentsDTO) {
    this.type = params.type;
    this.label = params.label ?? null;
    this.dashboard = new DashboardBuilderDashboard(params.dashboard);
  }
}

export interface ChatSessionDashboardReadyContentsDTO {
  type: ChatSessionContentsType.DashboardReady;
  label?: string | null;
  dashboard: DashboardBuilderDashboardDTO;
}

export type ChatSessionContents =
  | ChatSessionTextContents
  | ChatSessionToolCallContents
  | ChatSessionToolResultContents
  | ChatSessionDashboardReadyContents
  | ChatSessionTurnFailedContents;

export type ChatSessionContentsDTO =
  | ChatSessionTextContents
  | ChatSessionToolCallContents
  | ChatSessionToolResultContents
  | ChatSessionDashboardReadyContentsDTO
  | ChatSessionTurnFailedContents;
