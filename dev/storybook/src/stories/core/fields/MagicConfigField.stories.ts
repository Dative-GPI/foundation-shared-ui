import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { MagicFieldType } from "@dative-gpi/foundation-shared-domain/enums";

import FSMagicConfigField from "@dative-gpi/foundation-core-components/components/fields/FSMagicConfigField.vue";

import MagicConfigFieldVariations from "./examples/MagicConfigFieldVariations.vue";
import MagicConfigFieldVariationsSource from "./examples/MagicConfigFieldVariations.vue?raw";

const meta = {
  title: 'Core/Components/Input fields/MagicConfigField',
  component: FSMagicConfigField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSMagicConfigField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
};

export const Variations: Story = {
  render: () => h(MagicConfigFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicConfigFieldVariationsSource } } }
}