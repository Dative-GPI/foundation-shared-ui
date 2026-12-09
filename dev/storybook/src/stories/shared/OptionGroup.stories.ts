import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSOptionGroup from "@dative-gpi/foundation-shared-components/components/FSOptionGroup.vue";

import OptionGroupVariations from "./examples/OptionGroupVariations.vue";
import OptionGroupVariationsSource from "./examples/OptionGroupVariations.vue?raw";

const meta = {
  title: 'Shared/Components/OptionGroup',
  component: FSOptionGroup,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSOptionGroup>;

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
  render: () => h(OptionGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: OptionGroupVariationsSource } } }
}