import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSRadioGroup from "@dative-gpi/foundation-shared-components/components/FSRadioGroup.vue";

import RadioVariations from "./examples/RadioVariations.vue";
import RadioVariationsSource from "./examples/RadioVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Toggles/Radio',
  component: FSRadioGroup,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSRadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    values: [
      { value: 0, label: "First option", item: null },
      { value: 1, label: "Second option", item: null }
    ],
    modelValue: 0
  }
};

export const Variations: Story = {
  render: () => h(RadioVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: RadioVariationsSource } } }
}