import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSGradientField from "@dative-gpi/foundation-shared-components/components/fields/FSGradientField.vue";

import GradientFieldVariations from "./examples/GradientFieldVariations.vue";
import GradientFieldVariationsSource from "./examples/GradientFieldVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/GradientField',
  component: FSGradientField,
  args: {
    modelValue: ["#FF0000", "#0000FF"]
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSGradientField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Gradient"
  }
};

export const Variations: Story = {
  render: () => h(GradientFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GradientFieldVariationsSource } } }
}