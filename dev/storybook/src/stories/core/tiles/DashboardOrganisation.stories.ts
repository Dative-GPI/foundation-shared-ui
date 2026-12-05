import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSDashboardOrganisationTile from "@dative-gpi/foundation-core-components/components/tiles/FSDashboardOrganisationTile.vue";

import DashboardOrganisationVariations from "./examples/DashboardOrganisationVariations.vue";
import DashboardOrganisationVariationsSource from "./examples/DashboardOrganisationVariations.vue?raw";

const meta = {
  title: 'Core/Components/Tiles/DashboardOrganisation',
  component: FSDashboardOrganisationTile,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDashboardOrganisationTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dashboardOrganisationId: "1"
  }
};

export const Variations: Story = {
  render: () => h(DashboardOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationVariationsSource } } }
}

// Le parent reçoit un seul update:modelValue par clic (relais sans `emits` = deux appels).
export const SelectionEmitsOnce: Story = {
  args: {
    dashboardOrganisationId: "1",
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
