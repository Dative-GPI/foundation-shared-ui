import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSIconField from "@dative-gpi/foundation-shared-components/components/fields/FSIconField.vue";

import IconFieldVariations from "./examples/IconFieldVariations.vue";
import IconFieldVariationsSource from "./examples/IconFieldVariations.vue?raw";
import IconFieldRules from "./examples/IconFieldRules.vue";
import IconFieldRulesSource from "./examples/IconFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/IconField',
  component: FSIconField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSIconField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Icon"
  }
};

export const Variations: Story = {
  render: () => h(IconFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(IconFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldRulesSource } } }
}