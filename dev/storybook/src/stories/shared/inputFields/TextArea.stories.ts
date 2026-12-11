import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTextArea from "@dative-gpi/foundation-shared-components/components/fields/FSTextArea.vue";

import TextAreaVariations from "./examples/TextAreaVariations.vue";
import TextAreaVariationsSource from "./examples/TextAreaVariations.vue?raw";
import TextAreaRules from "./examples/TextAreaRules.vue";
import TextAreaRulesSource from "./examples/TextAreaRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TextArea',
  component: FSTextArea,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Text"
  }
};

export const Variations: Story = {
  render: () => h(TextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TextAreaVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TextAreaRulesSource } } }
}