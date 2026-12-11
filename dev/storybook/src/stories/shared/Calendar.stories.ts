import { h } from "vue";

import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSimpleCalendarHeader from "@dative-gpi/foundation-shared-components/components/calendar/FSSimpleCalendarHeader.vue";

import CalendarDefault from "./examples/CalendarDefault.vue";
import CalendarDefaultSource from "./examples/CalendarDefault.vue?raw";

const meta = {
  title: 'Shared/Components/Calendar',
  component: FSSimpleCalendarHeader,
  args: {
    month: 12,
    year: 2026
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FSSimpleCalendarHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    width: "500px"
  }
};

export const Default: Story = {
  render: () => h(CalendarDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: CalendarDefaultSource } } }
}