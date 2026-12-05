import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTimeField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeField.vue";

import TimeFieldVariations from "./examples/TimeFieldVariations.vue";
import TimeFieldVariationsSource from "./examples/TimeFieldVariations.vue?raw";
import TimeFieldRules from "./examples/TimeFieldRules.vue";
import TimeFieldRulesSource from "./examples/TimeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TimeField',
  component: FSTimeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTimeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Time"
  }
};

export const Variations: Story = {
  render: () => h(TimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldRulesSource } } }
}