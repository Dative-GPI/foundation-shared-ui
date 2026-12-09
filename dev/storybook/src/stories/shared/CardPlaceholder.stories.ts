import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSCardPlaceholder from "@dative-gpi/foundation-shared-components/components/FSCardPlaceholder.vue";

import CardPlaceholderVariations from "./examples/CardPlaceholderVariations.vue";
import CardPlaceholderVariationsSource from "./examples/CardPlaceholderVariations.vue?raw";

const meta = {
  title: 'Shared/Components/CardPlaceholder',
  component: FSCardPlaceholder,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSCardPlaceholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: "mdi-plus-circle-outline",
    label: "Click here to start"
  }
};

export const Variations: Story = {
  render: () => h(CardPlaceholderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CardPlaceholderVariationsSource } } }
}