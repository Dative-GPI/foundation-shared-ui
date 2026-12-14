import type { ApplicationScope } from "@dative-gpi/foundation-shared-domain/enums";

import type { DashboardDatePresetInfosDTO } from "../dashboardDatePresets";
import type { DashboardEntityPresetInfosDTO } from "../dashboardEntityPresets";
import type { DashboardVariableInfosDTO } from "../dashboardVariables";
import type { WidgetInfosDTO } from "../widgets";

export enum DashboardBuilderContentsType {
  Text = "text",
  ToolCall = "tool_call",
  ToolResult = "tool_result",
  DashboardReady = "dashboard_ready",
  TurnFailed = "turn_failed"
}

export interface DashboardBuilderTextContents {
  type: DashboardBuilderContentsType.Text;
  content: string;
}

export interface DashboardBuilderToolCallContents {
  type: DashboardBuilderContentsType.ToolCall;
  callId: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface DashboardBuilderToolResultContents {
  type: DashboardBuilderContentsType.ToolResult;
  callId: string;
  name: string;
  result: string;
}

export interface DashboardBuilderDashboardDTO {
  id: string;
  scope: ApplicationScope;
  locked: boolean;
  entityPresetCode?: string | null;
  datePresetCode?: string | null;
  variableCode?: string | null;
  datePresets?: DashboardDatePresetInfosDTO[] | null;
  entityPresets?: DashboardEntityPresetInfosDTO[] | null;
  variables: DashboardVariableInfosDTO[];
  widgets: WidgetInfosDTO[];
}

export interface DashboardBuilderDashboardReadyContents {
  type: DashboardBuilderContentsType.DashboardReady;
  // Next to the dashboard rather than in it: the Dashboard table has no label.
  label?: string | null;
  dashboard: DashboardBuilderDashboardDTO;
}

/** `code` is an error code (`errors.*`) translated by the front end. */
export interface DashboardBuilderTurnFailedContents {
  type: DashboardBuilderContentsType.TurnFailed;
  code: string;
}

export type DashboardBuilderContents =
  | DashboardBuilderTextContents
  | DashboardBuilderToolCallContents
  | DashboardBuilderToolResultContents
  | DashboardBuilderDashboardReadyContents
  | DashboardBuilderTurnFailedContents;
