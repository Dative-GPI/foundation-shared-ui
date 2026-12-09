import { beforeEach, describe, expect, it, vi } from "vitest";

import { OPTIONS } from "../../src/shared/foundation-shared-domain/tools";

// useDateFormat lit les traductions de Bones, qui lisent `window` : hors navigateur, on les simule.
vi.mock("@dative-gpi/bones-ui/composables", () => ({
  useTranslations: () => ({ $tr: (_code: string, fallback: string) => fallback })
}));

// L'état de l'application (langue, fuseau, jeton…) vit au niveau du module : chaque test repart d'un module neuf.
const loadApp = () => import("../../src/shared/foundation-shared-services/composables/app");

describe("état de l'application (useApp*)", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("n'est pas prêt tant que rien n'est défini", async () => {
    const { useAppAuthToken, useAppHost, useAppLanguageCode, useAppLanguages, useAppTimeZone } = await loadApp();

    expect(useAppAuthToken().authToken.value).toBeNull();
    expect(useAppAuthToken().ready.value).toBe(false);
    expect(useAppHost().ready.value).toBe(false);
    expect(useAppLanguageCode().ready.value).toBe(false);
    expect(useAppLanguages().ready.value).toBe(false);
    expect(useAppTimeZone().ready.value).toBe(false);
  });

  it("est prêt une fois la valeur définie", async () => {
    const { useAppLanguageCode, useAppTimeZone } = await loadApp();

    useAppLanguageCode().setAppLanguageCode("fr-FR");
    useAppTimeZone().setAppTimeZone("Europe/Paris");

    expect(useAppLanguageCode().ready.value).toBe(true);
    expect(useAppTimeZone().ready.value).toBe(true);
  });
});

describe("useDateFormat sans langue ni fuseau choisis", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  const epoch = Date.UTC(2026, 11, 9, 13, 45);

  it("formate avec la langue et le fuseau de la machine", async () => {
    const { useDateFormat } = await import("../../src/shared/foundation-shared-services/composables/useDateFormat");

    expect(useDateFormat().epochToShortDateFormat(epoch)).toBe(new Date(epoch).toLocaleString([], OPTIONS.shortDate));
  });

  it("formate avec la langue et le fuseau choisis", async () => {
    const { useAppLanguageCode, useAppTimeZone } = await loadApp();
    const { useDateFormat } = await import("../../src/shared/foundation-shared-services/composables/useDateFormat");

    useAppLanguageCode().setAppLanguageCode("en-US");
    useAppTimeZone().setAppTimeZone("Asia/Tokyo");

    expect(useDateFormat().epochToShortTimeOnlyFormat(epoch))
      .toBe(new Date(epoch).toLocaleString("en-US", { ...OPTIONS.shortTimeOnly, timeZone: "Asia/Tokyo" }));
  });
});
