import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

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

export const Default: Story = {
  args: {
    label: "Password"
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