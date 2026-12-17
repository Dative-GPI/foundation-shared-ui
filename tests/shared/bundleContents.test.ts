import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { build, type Rollup } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";

// Fichiers de la lib qu'un composant de base embarque une fois le tree-shaking fait (ce que le consommateur
// livre en production). Une liste qui grandit signale un import qui tire du code inutile : un baril, un service
// importé par un composant de présentation... Si l'ajout est voulu, mettre la liste à jour dans la même PR.

const root = fileURLToPath(new URL("../..", import.meta.url));
// Le composant seul (chemin depuis components/ de shared-components), compilé comme chez un consommateur.
// Les dépendances tierces (vue, vuetify...) restent externes : on ne compte que les fichiers de la lib.
const bundledFiles = async (component: string): Promise<string[]> => {
  const output = await build({
    configFile: false,
    logLevel: "silent",
    root,
    plugins: [vue(), vuetify({ autoImport: true })],
    build: {
      write: false,
      minify: false,
      lib: { entry: `src/shared/foundation-shared-components/components/${component}`, formats: ["es"], fileName: "bundle" },
      rollupOptions: {
        external: (id) => !id.startsWith("@dative-gpi/foundation-") && !/^[./\0]/.test(id) && !id.startsWith(root)
      }
    }
  }) as Rollup.RollupOutput[];
  const files = Object.entries(output[0].output[0].modules)
    .filter(([id, module]) => id.includes("/src/") && module.renderedLength > 0)
    .map(([id]) => id.replace(/^.*\/src\//, "").replace(/\?.*$/, ""));
  return [...new Set(files)].sort();
};

describe("bundle contents", () => {
  it("FSText", async () => {
    expect(await bundledFiles("FSText.vue")).toEqual([
      "shared/foundation-shared-components/components/FSText.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/composables/useSlots.ts",
      "shared/foundation-shared-components/composables/useTextFonts.ts",
      "shared/foundation-shared-components/models/colors.ts"
    ]);
  });

  it("FSIcon", async () => {
    expect(await bundledFiles("FSIcon.vue")).toEqual([
      "shared/foundation-shared-components/components/FSIcon.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/utils/css.ts"
    ]);
  });

  it("FSRow", async () => {
    expect(await bundledFiles("FSRow.vue")).toEqual([
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/utils/css.ts"
    ]);
  });

  it("FSCol", async () => {
    expect(await bundledFiles("FSCol.vue")).toEqual([
      "shared/foundation-shared-components/components/FSCol.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/utils/css.ts"
    ]);
  });

  it("FSCard", async () => {
    expect(await bundledFiles("FSCard.vue")).toEqual([
      "shared/foundation-shared-components/components/FSCard.vue",
      "shared/foundation-shared-components/components/FSRouterLink.vue",
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/models/variants.ts",
      "shared/foundation-shared-components/utils/css.ts",
      "shared/foundation-shared-services/composables/app/useAppHost.ts",
      "shared/foundation-shared-services/composables/useRouting.ts"
    ]);
  });

  it("FSButton", async () => {
    expect(await bundledFiles("FSButton.vue")).toEqual([
      "shared/foundation-shared-components/components/FSButton.vue",
      "shared/foundation-shared-components/components/FSCard.vue",
      "shared/foundation-shared-components/components/FSCol.vue",
      "shared/foundation-shared-components/components/FSIcon.vue",
      "shared/foundation-shared-components/components/FSRouterLink.vue",
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/components/FSSpan.vue",
      "shared/foundation-shared-components/components/FSText.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/composables/useSlots.ts",
      "shared/foundation-shared-components/composables/useTextFonts.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/models/variants.ts",
      "shared/foundation-shared-components/utils/attrs.ts",
      "shared/foundation-shared-components/utils/css.ts",
      "shared/foundation-shared-services/composables/app/useAppHost.ts",
      "shared/foundation-shared-services/composables/useRouting.ts"
    ]);
  });

  it("FSCheckbox", async () => {
    expect(await bundledFiles("FSCheckbox.vue")).toEqual([
      "shared/foundation-shared-components/components/FSCheckbox.vue",
      "shared/foundation-shared-components/components/FSCol.vue",
      "shared/foundation-shared-components/components/FSIcon.vue",
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/components/FSSpan.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/composables/useRules.ts",
      "shared/foundation-shared-components/composables/useSlots.ts",
      "shared/foundation-shared-components/composables/useTextFonts.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/utils/attrs.ts",
      "shared/foundation-shared-components/utils/css.ts"
    ]);
  });

  it("FSTextField", async () => {
    expect(await bundledFiles("fields/FSTextField.vue")).toEqual([
      "shared/foundation-shared-components/components/FSButton.vue",
      "shared/foundation-shared-components/components/FSCard.vue",
      "shared/foundation-shared-components/components/FSCol.vue",
      "shared/foundation-shared-components/components/FSIcon.vue",
      "shared/foundation-shared-components/components/FSRouterLink.vue",
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/components/FSSpan.vue",
      "shared/foundation-shared-components/components/FSText.vue",
      "shared/foundation-shared-components/components/fields/FSBaseField.vue",
      "shared/foundation-shared-components/components/fields/FSTextField.vue",
      "shared/foundation-shared-components/components/fields/textFieldDefinition.ts",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/composables/useRules.ts",
      "shared/foundation-shared-components/composables/useSlots.ts",
      "shared/foundation-shared-components/composables/useTextFonts.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/models/variants.ts",
      "shared/foundation-shared-components/utils/attrs.ts",
      "shared/foundation-shared-components/utils/css.ts",
      "shared/foundation-shared-services/composables/app/useAppHost.ts",
      "shared/foundation-shared-services/composables/useRouting.ts"
    ]);
  });

  it("FSSelectField", async () => {
    expect(await bundledFiles("fields/FSSelectField.vue")).toEqual([
      "shared/foundation-shared-components/components/FSButton.vue",
      "shared/foundation-shared-components/components/FSCard.vue",
      "shared/foundation-shared-components/components/FSCheckbox.vue",
      "shared/foundation-shared-components/components/FSCol.vue",
      "shared/foundation-shared-components/components/FSDialogMenu.vue",
      "shared/foundation-shared-components/components/FSFadeOut.vue",
      "shared/foundation-shared-components/components/FSIcon.vue",
      "shared/foundation-shared-components/components/FSLoader.vue",
      "shared/foundation-shared-components/components/FSRadio.vue",
      "shared/foundation-shared-components/components/FSRouterLink.vue",
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/components/FSSlideGroup.vue",
      "shared/foundation-shared-components/components/FSSpan.vue",
      "shared/foundation-shared-components/components/FSText.vue",
      "shared/foundation-shared-components/components/FSToggleSet.vue",
      "shared/foundation-shared-components/components/FSWrapGroup.vue",
      "shared/foundation-shared-components/components/buttons/FSButtonNextIcon.vue",
      "shared/foundation-shared-components/components/buttons/FSButtonPreviousIcon.vue",
      "shared/foundation-shared-components/components/fields/FSBaseField.vue",
      "shared/foundation-shared-components/components/fields/FSSelectField.vue",
      "shared/foundation-shared-components/components/fields/FSTextField.vue",
      "shared/foundation-shared-components/components/fields/textFieldDefinition.ts",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/composables/useDebounce.ts",
      "shared/foundation-shared-components/composables/useRules.ts",
      "shared/foundation-shared-components/composables/useSlots.ts",
      "shared/foundation-shared-components/composables/useStickyOffset.ts",
      "shared/foundation-shared-components/composables/useTextFonts.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/models/variants.ts",
      "shared/foundation-shared-components/utils/attrs.ts",
      "shared/foundation-shared-components/utils/css.ts",
      "shared/foundation-shared-services/composables/app/useAppHost.ts",
      "shared/foundation-shared-services/composables/useRouting.ts"
    ]);
  });

  it("FSDialog", async () => {
    expect(await bundledFiles("FSDialog.vue")).toEqual([
      "shared/foundation-shared-components/components/FSButton.vue",
      "shared/foundation-shared-components/components/FSCard.vue",
      "shared/foundation-shared-components/components/FSCol.vue",
      "shared/foundation-shared-components/components/FSDialog.vue",
      "shared/foundation-shared-components/components/FSDialogContent.vue",
      "shared/foundation-shared-components/components/FSIcon.vue",
      "shared/foundation-shared-components/components/FSRouterLink.vue",
      "shared/foundation-shared-components/components/FSRow.vue",
      "shared/foundation-shared-components/components/FSSpan.vue",
      "shared/foundation-shared-components/components/FSText.vue",
      "shared/foundation-shared-components/composables/useBreakpoints.ts",
      "shared/foundation-shared-components/composables/useColors.ts",
      "shared/foundation-shared-components/composables/useSlots.ts",
      "shared/foundation-shared-components/composables/useTextFonts.ts",
      "shared/foundation-shared-components/models/colors.ts",
      "shared/foundation-shared-components/models/variants.ts",
      "shared/foundation-shared-components/utils/attrs.ts",
      "shared/foundation-shared-components/utils/css.ts",
      "shared/foundation-shared-services/composables/app/useAppHost.ts",
      "shared/foundation-shared-services/composables/useRouting.ts"
    ]);
  });
});
