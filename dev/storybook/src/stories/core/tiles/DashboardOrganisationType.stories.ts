import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSDashboardOrganisationTypeTile from "@dative-gpi/foundation-core-components/components/tiles/FSDashboardOrganisationTypeTile.vue";

import DashboardOrganisationTypeVariations from "./examples/DashboardOrganisationTypeVariations.vue";
import DashboardOrganisationTypeVariationsSource from "./examples/DashboardOrganisationTypeVariations.vue?raw";

const meta = {
  title: 'Core/Components/Tiles/DashboardOrganisationType',
  component: FSDashboardOrganisationTypeTile,
  args: {
    dashboardOrganisationTypeId: "1"
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDashboardOrganisationTypeTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variations: Story = {
  render: () => h(DashboardOrganisationTypeVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationTypeVariationsSource } } }
}

// Le parent reçoit un seul update:modelValue par clic (relais sans `emits` = deux appels).
export const SelectionEmitsOnce: Story = {
  args: {
    dashboardOrganisationTypeId: "1",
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
