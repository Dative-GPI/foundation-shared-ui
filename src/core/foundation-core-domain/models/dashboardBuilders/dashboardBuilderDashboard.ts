import type { ApplicationScope } from "@dative-gpi/foundation-shared-domain/enums";

import { DashboardDatePresetInfos, type DashboardDatePresetInfosDTO } from "../dashboardDatePresets/dashboardDatePresetInfos";
import { DashboardEntityPresetInfos, type DashboardEntityPresetInfosDTO } from "../dashboardEntityPresets/dashboardEntityPresetInfos";
import { DashboardVariableInfos, type DashboardVariableInfosDTO } from "../dashboardVariables/dashboardVariableInfos";
import { WidgetInfos, type WidgetInfosDTO } from "../widgets/widgetInfos";

export class DashboardBuilderDashboard {
  id: string;
  scope: ApplicationScope;
  locked: boolean;
  entityPresetCode: string | null;
  datePresetCode: string | null;
  variableCode: string | null;
  datePresets: DashboardDatePresetInfos[];
  entityPresets: DashboardEntityPresetInfos[];
  variables: DashboardVariableInfos[];
  widgets: WidgetInfos[];

  constructor(params: DashboardBuilderDashboardDTO) {
    this.id = params.id;
    this.scope = params.scope;
    this.locked = params.locked;
    this.entityPresetCode = params.entityPresetCode ?? null;
    this.datePresetCode = params.datePresetCode ?? null;
    this.variableCode = params.variableCode ?? null;
    this.datePresets = (params.datePresets ?? []).map(dto => new DashboardDatePresetInfos(dto));
    this.entityPresets = (params.entityPresets ?? []).map(dto => new DashboardEntityPresetInfos(dto));
    this.variables = params.variables.map(dto => new DashboardVariableInfos(dto));
    this.widgets = params.widgets.map(dto => new WidgetInfos(dto));
  }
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
