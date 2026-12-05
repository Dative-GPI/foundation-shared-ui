import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSDateRangeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateRangeField.vue";

import DateRangeFieldVariations from "./examples/DateRangeFieldVariations.vue";
import DateRangeFieldVariationsSource from "./examples/DateRangeFieldVariations.vue?raw";
import DateRangeFieldRules from "./examples/DateRangeFieldRules.vue";
import DateRangeFieldRulesSource from "./examples/DateRangeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateRangeField',
  component: FSDateRangeField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSDateRangeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date range"
  }
};

export const Variations: Story = {
  render: () => h(DateRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesSource } } }
}