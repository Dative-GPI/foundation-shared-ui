import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSIconCard from "@dative-gpi/foundation-shared-components/components/FSIconCard.vue";

import IconCardVariations from "./examples/IconCardVariations.vue";
import IconCardVariationsSource from "./examples/IconCardVariations.vue?raw";

const meta = {
  title: 'Shared/Components/IconCard',
  component: FSIconCard,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSIconCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: "mdi-account"
  }
};

export const Variations: Story = {
  render: () => h(IconCardVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconCardVariationsSource } } }
}

