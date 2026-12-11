/// <reference types="vitest/config" />
// Plugins
import vue from "@vitejs/plugin-vue";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

// Utilities
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

import FoundationSharedAutoImport from "@dative-gpi/foundation-shared-loader";
import path from "node:path";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

const require = createRequire(import.meta.url);

// Modules publics de Vuetify, lus dans ses index (les dossiers de lib/ en contiennent
// d'anciens, non exportés et cassés, comme VTreeview).
// vite-plugin-vuetify importe chaque composant par son module, mais toutes les directives
// (`v-resize`…) par l'index `vuetify/directives` : il faut aussi le pré-optimiser.
function vuetifyModules(): string[] {
  const lib = path.dirname(require.resolve("vuetify/lib/components/index.mjs"));
  const modules = ["components", "directives"].flatMap((folder) => {
    const index = readFileSync(path.join(lib, "..", folder, "index.mjs"), "utf-8");
    return [...index.matchAll(/^export[^;]*from "\.\/([\w-]+)\/index\.mjs";/gm)]
      .map((match) => `vuetify/lib/${folder}/${match[1]}/index.mjs`);
  });
  return [...modules, "vuetify/directives"];
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: { transformAssetUrls },
    }),
    // https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vite-plugin
    vuetify({
      autoImport: true,
    }),
    FoundationSharedAutoImport({ skipShared: false }),
  ],
  define: { "process.env": {} },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
    extensions: [".js", ".json", ".jsx", ".mjs", ".ts", ".tsx", ".vue"],
  },
  server: {
    port: 3000,
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(import.meta.dirname, ".storybook"),
          }),
        ],
        // vite-plugin-vuetify importe chaque composant Vuetify à la demande : sans cette liste,
        // Vite découvre ces imports en cours d'exécution, ré-optimise et recharge la page,
        // ce qui fait échouer les fichiers de stories en cours.
        optimizeDeps: {
          include: vuetifyModules(),
        },
        // Signale aux plugins de Storybook qu'ils tournent dans un test (voir src/plugins/index.ts).
        define: { "import.meta.env.VITE_STORY_TESTS": JSON.stringify("true") },
        test: {
          name: "storybook",
          // L'analyse d'accessibilité (axe) d'une grande story dépasse les 15 s par défaut (Contrasts : 17 s).
          testTimeout: 30_000,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
