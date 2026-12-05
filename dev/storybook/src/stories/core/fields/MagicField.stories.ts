import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { MagicFieldType } from "@dative-gpi/foundation-shared-domain/enums";

import FSMagicField from "@dative-gpi/foundation-core-components/components/fields/FSMagicField.vue";

import MagicFieldVariations from "./examples/MagicFieldVariations.vue";
import MagicFieldVariationsSource from "./examples/MagicFieldVariations.vue?raw";
import MagicFieldSelects from "./examples/MagicFieldSelects.vue";
import MagicFieldSelectsSource from "./examples/MagicFieldSelects.vue?raw";

const meta = {
  title: 'Core/Components/Input fields/MagicField',
  component: FSMagicField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSMagicField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
};

export const Variations: Story = {
  render: () => h(MagicFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldVariationsSource } } }
}

export const Selects: Story = {
  render: () => h(MagicFieldSelects),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldSelectsSource } } }
}