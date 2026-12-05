import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSDashboardShallowTile from "@dative-gpi/foundation-core-components/components/tiles/FSDashboardShallowTile.vue";

import DashboardShallowVariations from "./examples/DashboardShallowVariations.vue";
import DashboardShallowVariationsSource from "./examples/DashboardShallowVariations.vue?raw";

const meta = {
  title: 'Core/Components/Tiles/DashboardShallow',
  component: FSDashboardShallowTile,
  args: {
    dashboardShallowId: "1"
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDashboardShallowTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variations: Story = {
  render: () => h(DashboardShallowVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardShallowVariationsSource } } }
}

// Le parent reçoit un seul update:modelValue par clic (relais sans `emits` = deux appels).
export const SelectionEmitsOnce: Story = {
  args: {
    dashboardShallowId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
};
