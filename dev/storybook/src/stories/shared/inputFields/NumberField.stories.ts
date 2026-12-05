import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSNumberField from "@dative-gpi/foundation-shared-components/components/fields/FSNumberField.vue";

import NumberFieldVariations from "./examples/NumberFieldVariations.vue";
import NumberFieldVariationsSource from "./examples/NumberFieldVariations.vue?raw";
import NumberFieldRules from "./examples/NumberFieldRules.vue";
import NumberFieldRulesSource from "./examples/NumberFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/NumberField',
  component: FSNumberField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSNumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Number"
  }
};

export const Variations: Story = {
  render: () => h(NumberFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(NumberFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldRulesSource } } }
}