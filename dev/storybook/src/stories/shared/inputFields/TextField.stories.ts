import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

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

export const Default: Story = {
  args: {
    label: "Text"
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