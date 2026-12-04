/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Plugins
import vuetify from "./vuetify";
import router from "./router";

import "leaflet";
import "leaflet.markercluster";

// Types
import type { App } from "vue";

import { ColorPlugin, MapsPlugin } from "@dative-gpi/foundation-shared-components/plugins";

import { TranslationPlugin } from "@dative-gpi/bones-ui";

import { installGoogleMapsMock } from "../mocks/googleMaps.mock";

export function registerPlugins (app: App) {
  // Sous Vitest (tests de stories), Google Maps est simulé : MapsPlugin ne charge alors pas le vrai script.
  if (import.meta.env.VITE_STORY_TESTS === "true") {
    installGoogleMapsMock();
  }
  app
    .use(vuetify)
    .use(router)
    .use(ColorPlugin)
    .use(MapsPlugin)
    .use(TranslationPlugin);
}
