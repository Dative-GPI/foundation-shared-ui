import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSDateTimeRangeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateTimeRangeField.vue";

import DateTimeRangeFieldVariations from "./examples/DateTimeRangeFieldVariations.vue";
import DateTimeRangeFieldVariationsSource from "./examples/DateTimeRangeFieldVariations.vue?raw";
import DateTimeRangeFieldRules from "./examples/DateTimeRangeFieldRules.vue";
import DateTimeRangeFieldRulesSource from "./examples/DateTimeRangeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateTimeRangeField',
  component: FSDateTimeRangeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDateTimeRangeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date & time range"
  }
};

export const Variations: Story = {
  render: () => h(DateTimeRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeRangeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateTimeRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeRangeFieldRulesSource } } }
}