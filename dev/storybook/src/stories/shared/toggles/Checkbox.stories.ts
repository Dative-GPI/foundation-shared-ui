import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";

import CheckboxVariations from "./examples/CheckboxVariations.vue";
import CheckboxVariationsSource from "./examples/CheckboxVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Toggles/Checkbox',
  component: FSCheckbox,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Checkbox",
    modelValue: false
  }
};

export const Variations: Story = {
  render: () => h(CheckboxVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CheckboxVariationsSource } } }
}