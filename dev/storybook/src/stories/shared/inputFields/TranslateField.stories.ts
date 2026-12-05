import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTranslateField from "@dative-gpi/foundation-shared-components/components/fields/FSTranslateField.vue";

import TranslateFieldVariations from "./examples/TranslateFieldVariations.vue";
import TranslateFieldVariationsSource from "./examples/TranslateFieldVariations.vue?raw";

import TranslateFieldRules from "./examples/TranslateFieldRules.vue";
import TranslateFieldRulesSource from "./examples/TranslateFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TranslateField',
  component: FSTranslateField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTranslateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
};

export const Variations: Story = {
  render: () => h(TranslateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TranslateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldRulesSource } } }
}