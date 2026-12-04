/// <reference types="vitest/config" />
// Plugins
import vue from "@vitejs/plugin-vue";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

// Utilities
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

import FoundationSharedAutoImport from "@dative-gpi/foundation-shared-loader";
import path from "node:path";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

const require = createRequire(import.meta.url);

// Modules publics de Vuetify, lus dans ses index (les dossiers de lib/ en contiennent
// d'anciens, non exportés et cassés, comme VTreeview).
function vuetifyModules(): string[] {
  const lib = path.dirname(require.resolve("vuetify/lib/components/index.mjs"));
  return ["components", "directives"].flatMap((folder) => {
    const index = readFileSync(path.join(lib, "..", folder, "index.mjs"), "utf-8");
    return [...index.matchAll(/^export[^;]*from "\.\/([\w-]+)\/index\.mjs";/gm)]
      .map((match) => `vuetify/lib/${folder}/${match[1]}/index.mjs`);
  });
}

// Points d'entrée des paquets domaine et services de la lib importés par le code (lib et stories).
// Ce sont des liens de workspace : sans pré-bundle, Vite sert chacun de leurs fichiers à part et une story
// en charge ~700. La page de revue, qui ouvre une vingtaine de stories à la fois, épuise alors Chrome
// (ERR_INSUFFICIENT_RESOURCES). On les liste tous : un point d'entrée oublié serait servi depuis la source,
// à côté du bundle, avec une seconde instance de l'état des services (organisation courante...).
function internalModules(): string[] {
  const roots = [path.join(import.meta.dirname, "../../src"), path.join(import.meta.dirname, "src"), path.join(import.meta.dirname, ".storybook")];
  const specifiers = new Set<string>();
  for (const root of roots) {
    for (const file of readdirSync(root, { recursive: true, encoding: "utf-8" })) {
      if (!/\.(ts|vue)$/.test(file) || file.includes("node_modules")) {
        continue;
      }
      const code = readFileSync(path.join(root, file), "utf-8");
      for (const match of code.matchAll(/from\s+["'](@dative-gpi\/foundation-[a-z]+-(?:domain|services)[^"']*)["']/g)) {
        specifiers.add(match[1]);
      }
    }
  }
  // Un fichier d'enums seul (`enums/agendas`) est pris par Vite pour du CommonJS (needsInterop) : l'import
  // nommé échoue. Ce sont des valeurs sans état, on peut les laisser servir depuis la source.
  const enumOnly = (specifier: string): boolean => {
    const file = path.join(import.meta.dirname, "../..", specifier.replace(/^@dative-gpi\/foundation-([a-z]+)-/, "src/$1/foundation-$1-") + ".ts");
    return existsSync(file) && /^export enum /m.test(readFileSync(file, "utf-8")) && !/^export (?!enum )/m.test(readFileSync(file, "utf-8"));
  };
  return [...specifiers].filter((specifier) => !enumOnly(specifier)).sort();
}

// Empreinte du contenu des paquets domaine et services. Vite ne reconstruit son pré-bundle que si sa clé de
// cache change, et cette clé ne dépend que du lockfile et de la configuration : sans empreinte, une modification
// d'un modèle resterait invisible, même après redémarrage (et les tests de stories tourneraient sur l'ancien code).
function internalSourcesHash(): string {
  const hash = createHash("sha1");
  const src = path.join(import.meta.dirname, "../../src");
  for (const file of readdirSync(src, { recursive: true, encoding: "utf-8" }).sort()) {
    if (/foundation-[a-z]+-(domain|services)\//.test(file) && file.endsWith(".ts") && !file.includes("node_modules")) {
      hash.update(file).update(readFileSync(path.join(src, file)));
    }
  }
  return hash.digest("hex");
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
  // vite-plugin-vuetify importe chaque composant Vuetify à la demande : sans cette liste, Vite découvre
  // ces imports en cours de route, ré-optimise et recharge la page (en test : les fichiers en cours échouent).
  optimizeDeps: {
    include: [...vuetifyModules(), ...internalModules()],
    // Constante que le code n'utilise pas : elle ne change rien au bundle, seulement la clé de cache.
    esbuildOptions: { define: { __FOUNDATION_SOURCES_HASH__: JSON.stringify(internalSourcesHash()) } },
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
