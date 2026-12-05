import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";

import TextFieldVariations from "./examples/TextFieldVariations.vue";
import TextFieldVariationsSource from "./examples/TextFieldVariations.vue?raw";
import TextFieldRules from "./examples/TextFieldRules.vue";
import TextFieldRulesSource from "./examples/TextFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TextField',
  component: FSTextField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTextField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Le libellé est une prop de FSTextField et le clic un de ses événements : le champ les reprend et les transmet,
// le clic une seule fois.
export const Default: Story = {
  args: {
    label: "Text",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Text")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
};

export const Variations: Story = {
  render: () => h(TextFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TextFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFieldRulesSource } } }
}