import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSimpleTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSSimpleTileUI.vue";

import SimpleTileVariations from "./examples/SimpleTileVariations.vue";
import SimpleTileVariationsSource from "./examples/SimpleTileVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Tiles/SimpleTile',
  component: FSSimpleTileUI,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSSimpleTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Tile",
    code: "code",
    icon: "mdi-account"
  }
};

export const Variations: Story = {
  render: () => h(SimpleTileVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleTileVariationsSource } } }
}

