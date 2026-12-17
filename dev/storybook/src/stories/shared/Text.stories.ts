import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import { useBreakpoints } from "@dative-gpi/foundation-shared-components/composables";

import TextFonts from "./examples/TextFonts.vue";
import TextFontsSource from "./examples/TextFonts.vue?raw";

const meta = {
  title: "Shared/Components/Text",
  component: FSText,
  tags: ["autodocs"],
  argTypes: {
    font: {
      control: { type: "select" },
      options: ["text-h1", "text-h2", "text-h3", "text-body", "text-button", "text-overline", "text-formula"]
    },
    variant: {
      control: { type: "select" },
      options: ["base", "baseContrast", "light", "lightContrast", "dark", "darkContrast", "soft", "softContrast"]
    },
    wordBreak: {
      control: { type: "radio" },
      options: ["normal", "break-all", "keep-all", "break-word"]
    }
  }
} satisfies Meta<typeof FSText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Pumping station, north building"
  }
};

// Chaque police a les tailles de fontStyles (useBreakpoints), que FSText reçoit de sa classe fs-text-fonts.
export const Fonts: Story = {
  render: () => h(TextFonts),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFontsSource } } },
  play: async ({ canvas }) => {
    const sizes: Record<string, string> = useBreakpoints().fontStyles.value;
    const fonts = [["Heading 1", "h1"], ["Heading 2", "h2"], ["Heading 3", "h3"], ["Body", "body"], ["Button", "button"], ["Overline", "overline"], ["Formula", "formula"]];
    for (const [label, font] of fonts) {
      const style = getComputedStyle(await canvas.findByText(label));
      await expect(style.fontSize).toBe(sizes[`--fs-font-${font}-font-size`]);
      await expect(style.lineHeight).toBe(sizes[`--fs-font-${font}-line-height`]);
      // Chromium écrit « normal » pour un espacement nul.
      await expect(parseFloat(style.letterSpacing) || 0).toBe(parseFloat(sizes[`--fs-font-${font}-letter-spacing`]));
    }
  }
};
