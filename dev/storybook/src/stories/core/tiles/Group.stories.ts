import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSGroupTile from "@dative-gpi/foundation-core-components/components/tiles/FSGroupTile.vue";

import GroupVariations from "./examples/GroupVariations.vue";
import GroupVariationsSource from "./examples/GroupVariations.vue?raw";

const meta = {
  title: 'Core/Components/Tiles/Group',
  component: FSGroupTile,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSGroupTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    groupId: "1"
  }
};

export const Variations: Story = {
  render: () => h(GroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupVariationsSource } } }
}

// Le parent reçoit un seul update:modelValue par clic (relais sans `emits` = deux appels).
export const SelectionEmitsOnce: Story = {
  args: {
    groupId: "1",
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
