import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSelectField from "@dative-gpi/foundation-shared-components/components/fields/FSSelectField.vue";

import SelectFieldVariations from "./examples/SelectFieldVariations.vue";
import SelectFieldVariationsSource from "./examples/SelectFieldVariations.vue?raw";
import SelectFieldRules from "./examples/SelectFieldRules.vue";
import SelectFieldRulesSource from "./examples/SelectFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/SelectField',
  component: FSSelectField,
  args: {
    items: [
      { id: "1", label: "Option 1" },
      { id: "2", label: "Option 2" },
      { id: "3", label: "Option 3" }
    ]
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSSelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Select"
  }
};

export const Variations: Story = {
  render: () => h(SelectFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(SelectFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldRulesSource } } }
}