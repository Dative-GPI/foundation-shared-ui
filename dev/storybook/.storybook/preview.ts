import { withVuetifyTheme } from "./withVuetifyTheme.decorator";
import { withVModel } from "./withVModel.decorator";
import { type Preview, setup } from "@storybook/vue3-vite";
import { mockApp } from "../src/plugins/axiosmock";
import type { App } from "vue";

import { registerPlugins } from "../src/plugins";
import { captureVueWarnings } from "../src/stories/utils/vueWarnings";

// Une story ne doit émettre aucun avertissement de Vue (prop invalide ou manquante, attribut ou listener non hérité,
// composant non résolu…) : c'est presque toujours une prop de la lib mal typée ou une story fausse.
let vueWarnings: ReturnType<typeof captureVueWarnings> | null = null;

const preview: Preview = {
  beforeEach: () => {
    vueWarnings = captureVueWarnings();
    return () => {
      vueWarnings?.restore();
      vueWarnings = null;
    };
  },
  afterEach: () => {
    const messages = vueWarnings?.messages() ?? [];
    if (messages.length > 0) {
      throw new Error(`La story a émis ${messages.length} avertissement(s) de Vue :\n${messages.join("\n")}`);
    }
  },
  parameters: {
    // Accessibilité (axe) sur chaque story : "todo" signale les violations sans faire échouer
    // les tests. Passer un composant en "error" (parameters.a11y.test de sa story) une fois corrigé.
    a11y: {
      test: "todo"
    },
    backgrounds: {},
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    }
  },

  initialGlobals: {
    backgrounds: {
      value: "light"
    }
  }
};

mockApp();

setup((app:App) => {
  registerPlugins(app);
})

setup((app:App) => {
  app.config.globalProperties.$XYZ = "XYZ"
})

export const globalTypes = {
  theme: {
    name: "Theme",
    description: "Global theme for components",
    toolbar: {
      icon: "paintbrush",
      // Array of plain string values or MenuItem shape
      items: [
        { value: "light", title: "Light", left: "🌞" },
        { value: "dark", title: "Dark", left: "🌛" },
      ],
      // Change title based on selected value
      dynamicTitle: true,
    },
  },
};

// withVModel d'abord : il est le plus proche de la story, qui reçoit de lui les args et leurs mises à jour.
export const decorators = [withVModel, withVuetifyTheme]
export default preview;