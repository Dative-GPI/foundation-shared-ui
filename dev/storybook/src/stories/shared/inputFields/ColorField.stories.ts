import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSColorField from "@dative-gpi/foundation-shared-components/components/fields/FSColorField.vue";

import ColorFieldVariations from "./examples/ColorFieldVariations.vue";
import ColorFieldVariationsSource from "./examples/ColorFieldVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/ColorField',
  component: FSColorField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSColorField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Color",
    allowOpacity: false
  }
};

export const Variations: Story = {
  render: () => h(ColorFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorFieldVariationsSource } } }
}