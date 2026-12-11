import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSPasswordField from "@dative-gpi/foundation-shared-components/components/fields/FSPasswordField.vue";

import PasswordFieldVariations from "./examples/PasswordFieldVariations.vue";
import PasswordFieldVariationsSource from "./examples/PasswordFieldVariations.vue?raw";
import PasswordFieldRules from "./examples/PasswordFieldRules.vue";
import PasswordFieldRulesSource from "./examples/PasswordFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/PasswordField',
  component: FSPasswordField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSPasswordField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Le libellé est une prop de FSTextField et le clic un de ses événements : le champ les reprend et les transmet,
// le clic une seule fois.
export const Default: Story = {
  args: {
    label: "Password",
    onClick: fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await expect(await canvas.findByText("Password")).toBeVisible();
    // Un champ mot de passe n'a pas de rôle ARIA (ni `textbox`, ni autre) : on le trouve par son type.
    await userEvent.click(canvasElement.querySelector<HTMLElement>("input[type=password]")!);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
};

export const Variations: Story = {
  render: () => h(PasswordFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(PasswordFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldRulesSource } } }
}