import type { AutoRefresh } from "@dative-gpi/foundation-shared-domain/enums";

export interface CreateDashboardShallowDatePresetDTO {
  hiddenCode: string;
  startDate: string;
  endDate: string;
  useAutoRefresh: boolean;
  autoRefresh: AutoRefresh;
}