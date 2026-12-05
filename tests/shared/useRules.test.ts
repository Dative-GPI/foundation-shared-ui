import { describe, expect, it } from "vitest";
import { createApp } from "vue";

import { useRules } from "../../src/shared/foundation-shared-components/composables/useRules";

// useRules lit le `validateOn` du formulaire par `inject` : on l'appelle dans le contexte d'une application.
const getMessages = (...args: Parameters<ReturnType<typeof useRules>["getMessages"]>) =>
  createApp({}).runWithContext(() => useRules().getMessages(...args));

describe("useRules.getMessages", () => {
  it("shows once a message both dates of a range get", () => {
    const max = (value: number) => value <= 10 || "Too late";
    expect(getMessages([12, 15], [max], true)).toEqual(["Too late"]);
  });

  it("joins different messages as one sentence", () => {
    const max = (value: number) => value <= 10 || "Too late";
    const even = (value: number) => value % 2 === 0 || "Must be even";
    expect(getMessages(13, [max, even])).toEqual(["Too late", "must be even"]);
  });
});
