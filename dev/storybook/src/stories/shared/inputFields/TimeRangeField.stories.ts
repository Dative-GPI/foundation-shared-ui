import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTimeRangeField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeRangeField.vue";

import TimeRangeFieldVariations from "./examples/TimeRangeFieldVariations.vue";
import TimeRangeFieldVariationsSource from "./examples/TimeRangeFieldVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TimeRangeField',
  component: FSTimeRangeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTimeRangeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Time range",
    showVariant: true,
    modelValue: {
      startDay: 0,
      startHour: 22,
      startMinute: 0,
      endDay: 0,
      endHour: 6,
      endMinute: 0,
      variant: 2
    }
  }
};

export const Variations: Story = {
  render: () => h(TimeRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeRangeFieldVariationsSource } } }
}