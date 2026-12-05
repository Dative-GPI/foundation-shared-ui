import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSFolderTile from "@dative-gpi/foundation-core-components/components/tiles/FSFolderTile.vue";

import FolderVariations from "./examples/FolderVariations.vue";
import FolderVariationsSource from "./examples/FolderVariations.vue?raw";

const meta = {
  title: 'Core/Components/Tiles/Folder',
  component: FSFolderTile,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSFolderTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    folderId: "1"
  }
};

export const Variations: Story = {
  render: () => h(FolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: FolderVariationsSource } } }
}

// Le parent reçoit un seul update:modelValue par clic (relais sans `emits` = deux appels).
export const SelectionEmitsOnce: Story = {
  args: {
    folderId: "1",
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
