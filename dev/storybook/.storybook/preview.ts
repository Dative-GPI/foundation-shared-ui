import { withVuetifyTheme } from "./withVuetifyTheme.decorator";
import { type Preview, setup } from "@storybook/vue3-vite";
import { mockApp } from "../src/plugins/axiosmock";
import type { App } from "vue";

import { registerPlugins } from "../src/plugins";

const preview: Preview = {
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

export const decorators = [withVuetifyTheme]
export default preview;