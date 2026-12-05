import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTranslateTextArea from "@dative-gpi/foundation-shared-components/components/fields/FSTranslateTextArea.vue";

import TranslateTextAreaVariations from "./examples/TranslateTextAreaVariations.vue";
import TranslateTextAreaVariationsSource from "./examples/TranslateTextAreaVariations.vue?raw";

import TranslateTextAreaRules from "./examples/TranslateTextAreaRules.vue";
import TranslateTextAreaRulesSource from "./examples/TranslateTextAreaRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TranslateTextArea',
  component: FSTranslateTextArea,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTranslateTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
};

export const Variations: Story = {
  render: () => h(TranslateTextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}