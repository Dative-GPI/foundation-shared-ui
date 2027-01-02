// This file has been automatically migrated to valid ESM format by Storybook.
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import type { StorybookConfig } from "@storybook/vue3-vite";

import { withExampleSnippets } from "./exampleSnippets.ts";

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-mcp"),
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-a11y")
  ],

  framework: {
    name: getAbsolutePath("@storybook/vue3-vite"),
    options: {},
  },
  storySorts: [{ order: ["Foundation-UI", "Foundation", "Pages"] }],
  features: {
    // La surbrillance (l'addon d'accessibilité s'en sert pour entourer un élément) observe tout le DOM de la story : à
    // chaque nœud ajouté ou retiré, elle reparcourt la page et calcule le style de chaque élément. Sur une liste
    // virtuelle, qui monte des lignes à chaque défilement, c'était la moitié du CPU (profil du 18/12/2026) : Storybook
    // ne reflétait plus l'application. Le panneau d'accessibilité liste toujours les erreurs.
    highlight: false
  },
  experimental_storyDocsProvider: async (provider) => withExampleSnippets(provider)
};
export default config;

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, "package.json")));
}