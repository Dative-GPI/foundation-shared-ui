import { describe, expect, it } from "vitest";

import { useAppOrganisationId } from "../../src/core/foundation-core-services/composables/app/useAppOrganisationId";
import { WIDGET_TEMPLATE_URL } from "../../src/core/foundation-core-services/config/urls/widgetTemplates";

describe("core URLs", () => {
  it("encodes the widget template id", () => {
    useAppOrganisationId().setAppOrganisationId("dative");
    expect(WIDGET_TEMPLATE_URL("a/b?c")).toBe("/api/foundation/core/v1/organisations/dative/widget-templates/a%2Fb%3Fc");
  });
});
