import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSToggleSet from "@dative-gpi/foundation-shared-components/components/FSToggleSet.vue";

import ToggleSetVariations from "./examples/ToggleSetVariations.vue";
import ToggleSetVariationsSource from "./examples/ToggleSetVariations.vue?raw";

const meta = {
  title: 'Shared/Components/ToggleSet',
  component: FSToggleSet,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSToggleSet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    values: [
      { id: "1", label: "One" },
      { id: "2", label: "Two" },
      { id: "3", label: "Three" }
    ],
    modelValue: "1"
  }
};

export const Variations: Story = {
  render: () => h(ToggleSetVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ToggleSetVariationsSource } } }
}