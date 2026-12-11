import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSwitch from "@dative-gpi/foundation-shared-components/components/FSSwitch.vue";

import SwitchVariations from "./examples/SwitchVariations.vue";
import SwitchVariationsSource from "./examples/SwitchVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Toggles/Switch',
  component: FSSwitch,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Switch",
    modelValue: false
  }
};

export const Variations: Story = {
  render: () => h(SwitchVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SwitchVariationsSource } } }
}