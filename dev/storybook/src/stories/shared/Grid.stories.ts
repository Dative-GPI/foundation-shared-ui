import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSGrid from "@dative-gpi/foundation-shared-components/components/FSGrid.vue";

import GridVariations from "./examples/GridVariations.vue";
import GridVariationsSource from "./examples/GridVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Lists/Grid',
  component: FSGrid,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { label: "Permission 1", code: "permission1", value: "1" },
      { label: "Permission 2", code: "permission2", value: "2" },
      { label: "Permission 3", code: "permission3", value: "3" }
    ]
  }
};

export const Variations: Story = {
  render: () => h(GridVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GridVariationsSource } } }
}