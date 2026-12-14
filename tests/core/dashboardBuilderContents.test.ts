import { describe, expectTypeOf, it } from "vitest";

// Imported from its file: the models index pulls the services, which need a browser.
import type { DashboardBuilderDashboardDTO } from "@dative-gpi/foundation-core-domain/models/dashboardBuilders/dashboardBuilderContents";

// The NLP engine serializes the dashboard with `WhenWritingNull`: a null field is left out of the JSON.
// `DashboardAssembler` always sets `VariableCode` to null and passes on the presets and codes the model gave, null included.
// Only these fields are always sent.
type SerializedDashboard = Pick<DashboardBuilderDashboardDTO, "id" | "scope" | "locked" | "variables" | "widgets">;

describe("DashboardBuilderDashboardDTO", () => {
  it("accepts a dashboard whose null fields were left out of the JSON", () => {
    expectTypeOf<SerializedDashboard>().toExtend<DashboardBuilderDashboardDTO>();
  });
});
