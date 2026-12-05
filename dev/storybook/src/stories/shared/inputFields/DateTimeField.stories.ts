import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSDateTimeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateTimeField.vue";

import DateTimeFieldVariations from "./examples/DateTimeFieldVariations.vue";
import DateTimeFieldVariationsSource from "./examples/DateTimeFieldVariations.vue?raw";
import DateTimeFieldRules from "./examples/DateTimeFieldRules.vue";
import DateTimeFieldRulesSource from "./examples/DateTimeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateTimeField',
  component: FSDateTimeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDateTimeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date & time"
  }
};

export const Variations: Story = {
  render: () => h(DateTimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateTimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeFieldRulesSource } } }
}