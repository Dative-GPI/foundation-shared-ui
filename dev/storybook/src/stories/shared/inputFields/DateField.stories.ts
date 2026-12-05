import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSDateField from "@dative-gpi/foundation-shared-components/components/fields/FSDateField.vue";

import DateFieldVariations from "./examples/DateFieldVariations.vue";
import DateFieldVariationsSource from "./examples/DateFieldVariations.vue?raw";
import DateFieldRules from "./examples/DateFieldRules.vue";
import DateFieldRulesSource from "./examples/DateFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateField',
  component: FSDateField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSDateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date"
  }
};

export const Variations: Story = {
  render: () => h(DateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateFieldRulesSource } } }
}