import { beforeEach, describe, expect, it, vi } from "vitest";

// useBreakpoints lit la fenêtre au chargement, et useTextFonts ajoute une feuille de style au document : hors
// navigateur, on les simule. Leur état vit au niveau du module : chaque test repart de modules neufs.
const load = async (width: number) => {
  const listeners = new Map<string, () => void>();
  const fakeWindow = {
    innerWidth: width,
    innerHeight: 900,
    outerWidth: width,
    document: { hasFocus: () => true },
    addEventListener: (name: string, listener: () => void) => listeners.set(name, listener)
  };
  const sheets: { id: string, textContent: string }[] = [];
  vi.stubGlobal("window", fakeWindow);
  vi.stubGlobal("document", {
    createElement: () => ({ id: "", textContent: "" }),
    head: { appendChild: (sheet: { id: string, textContent: string }) => sheets.push(sheet) }
  });
  const { useTextFonts } = await import("../../src/shared/foundation-shared-components/composables/useTextFonts");
  // Le même Vue que le composable, pour que le scope du composant simulé soit bien celui que voit useTextFonts.
  const { effectScope, nextTick } = await import("vue");
  const resize = (newWidth: number) => {
    fakeWindow.innerWidth = newWidth;
    fakeWindow.outerWidth = newWidth;
    listeners.get("resize")!();
  };
  return { useTextFonts, sheets, resize, effectScope, nextTick };
};

describe("useTextFonts", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
  });

  it("déclare une seule fois les variables de police, sur la classe fs-text-fonts", async () => {
    const { useTextFonts, sheets } = await load(1280);

    useTextFonts();
    useTextFonts();
    useTextFonts();

    expect(sheets).toHaveLength(1);
    expect(sheets[0].id).toBe("fs-text-fonts");
    expect(sheets[0].textContent).toMatch(/^\.fs-text-fonts \{ .* \}$/);
    expect(sheets[0].textContent).toContain("--fs-font-body-font-size: 14px;");
    expect(sheets[0].textContent).toContain("--fs-font-h1-line-height: 40px;");
    expect(sheets[0].textContent.match(/--fs-font-/g)).toHaveLength(21);
  });

  it("prend les tailles mobiles sous 1264 px de large", async () => {
    const { useTextFonts, sheets } = await load(1000);

    useTextFonts();

    expect(sheets[0].textContent).toContain("--fs-font-body-font-size: 12px;");
    expect(sheets[0].textContent).toContain("--fs-font-h1-line-height: 32px;");
  });

  it("suit la fenêtre qui passe le seuil, après l'arrêt du composant qui l'a lancé", async () => {
    const { useTextFonts, sheets, resize, effectScope, nextTick } = await load(1280);
    const component = effectScope();
    component.run(() => useTextFonts());
    component.stop();

    resize(1000);
    await nextTick();
    expect(sheets[0].textContent).toContain("--fs-font-body-font-size: 12px;");

    resize(1440);
    await nextTick();
    expect(sheets[0].textContent).toContain("--fs-font-body-font-size: 14px;");
    expect(sheets).toHaveLength(1);
  });
});
