import { describe, expect, it, vi } from "vitest";

import { ApplicationScope, ChatMessageRole } from "@dative-gpi/foundation-shared-domain/enums";
import { WidgetTemplateType } from "@dative-gpi/foundation-shared-domain/enums/widgetTemplates";
// Imported from their files: the models index pulls the services, which need a browser.
import { ChatSessionContentsType, ChatSessionDashboardReadyContents } from "@dative-gpi/foundation-core-domain/models/chatSessionMessages/chatSessionContents";
import { ChatSessionMessageInfos } from "@dative-gpi/foundation-core-domain/models/chatSessionMessages/chatSessionMessageInfos";
import { ChatSessionEvent, ChatSessionEventType } from "@dative-gpi/foundation-core-domain/models/chatSessions/chatSessionEvent";
import { DashboardBuilderDashboard } from "@dative-gpi/foundation-core-domain/models/dashboardBuilders/dashboardBuilderDashboard";
import { WidgetInfos } from "@dative-gpi/foundation-core-domain/models/widgets/widgetInfos";

// The preset classes translate their label through the app language, read in the browser: simulated here.
vi.mock("@dative-gpi/foundation-shared-services/tools/translate", () => ({
  translate: (_translations: unknown[], _accessor: unknown, defaultValue: string) => defaultValue
}));

const widget = {
  id: "widget",
  hiddenCode: "W",
  templateType: WidgetTemplateType.Foundation,
  templateId: "template",
  hideBorders: false,
  width: 4,
  height: 2,
  x: 0,
  y: 0,
  targetScreenSize: "l" as const,
  meta: {}
};

const dashboardReady = {
  type: ChatSessionContentsType.DashboardReady as const,
  label: "Temperatures",
  dashboard: { id: "dashboard", scope: ApplicationScope.Organisation, locked: false, variables: [], widgets: [widget] }
};

const message = (content: ConstructorParameters<typeof ChatSessionMessageInfos>[0]["content"]) => new ChatSessionMessageInfos({
  id: "message",
  chatSessionId: "session",
  index: 0,
  role: ChatMessageRole.Application,
  content,
  timestamp: "2026-12-14T10:00:00Z"
});

describe("chat session contents", () => {
  it("builds the dashboard of a dashboard_ready message with its classes", () => {
    const content = message(dashboardReady).content;

    expect(content).toBeInstanceOf(ChatSessionDashboardReadyContents);
    if (!(content instanceof ChatSessionDashboardReadyContents)) {
      return;
    }
    expect(content.label).toBe("Temperatures");
    expect(content.dashboard).toBeInstanceOf(DashboardBuilderDashboard);
    expect(content.dashboard.widgets[0]).toBeInstanceOf(WidgetInfos);
  });

  it("builds the dashboard of a dashboard_ready hub event with its classes", () => {
    const content = new ChatSessionEvent({ type: ChatSessionEventType.DashboardReady, content: dashboardReady }).content;

    expect(content).toBeInstanceOf(ChatSessionDashboardReadyContents);
  });

  // The NLP engine leaves null fields out of the JSON: the model holds null and empty lists instead.
  it("holds null and empty lists for the fields the engine left out", () => {
    const content = new ChatSessionDashboardReadyContents({
      type: ChatSessionContentsType.DashboardReady,
      dashboard: { id: "dashboard", scope: ApplicationScope.Organisation, locked: false, variables: [], widgets: [] }
    });

    expect(content.label).toBeNull();
    expect(content.dashboard.entityPresetCode).toBeNull();
    expect(content.dashboard.datePresetCode).toBeNull();
    expect(content.dashboard.variableCode).toBeNull();
    expect(content.dashboard.datePresets).toEqual([]);
    expect(content.dashboard.entityPresets).toEqual([]);
  });

  it("keeps the other contents as they are", () => {
    const text = { type: ChatSessionContentsType.Text as const, content: "Hello" };
    expect(message(text).content).toEqual(text);
    expect(message(null).content).toBeNull();
  });
});
