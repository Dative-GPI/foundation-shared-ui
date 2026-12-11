import { describe, expect, it } from "vitest";

import { toVuetify } from "@dative-gpi/foundation-shared-components/utils/vuetify";

// Vuetify types an absent value as undefined: toVuetify is the one conversion from the library's null.
describe("toVuetify", () => {
  it("gives Vuetify undefined for null", () => {
    expect(toVuetify(null)).toBeUndefined();
  });

  it("keeps a value, falsy ones included", () => {
    expect(toVuetify(0)).toBe(0);
    expect(toVuetify("")).toBe("");
    expect(toVuetify(false)).toBe(false);
    expect(toVuetify("4px")).toBe("4px");
  });
});
