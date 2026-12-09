import { describe, expect, it, vi } from "vitest";

import { TimeRules } from "../../src/shared/foundation-shared-components/models/rules";

// rules.ts lit les traductions et le format des dates au chargement : hors navigateur, on les simule.
vi.mock("@dative-gpi/bones-ui/composables", () => ({
  useTranslations: () => ({ $tr: (_code: string, fallback: string) => fallback })
}));
vi.mock("@dative-gpi/foundation-shared-services/composables", () => ({
  useDateFormat: () => ({ epochToLongDateFormat: (epoch: number) => epoch.toString() })
}));
// Les utilitaires des composants chargent useBreakpoints, qui lit `window`.
vi.mock("../../src/shared/foundation-shared-components/utils", () => ({
  getTimeBestString: (value: number) => value.toString(),
  validateOperation: () => true
}));

describe("TimeRules.required", () => {
  it("accepts a duration of 0", () => {
    expect(TimeRules.required()(0)).toBe(true);
  });

  it("rejects an empty field", () => {
    expect(TimeRules.required()(null)).toBe("Required");
  });
});
