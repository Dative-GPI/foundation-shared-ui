import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSFolderTile from "@dative-gpi/foundation-core-components/components/tiles/FSFolderTile.vue";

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

export const Variations: Story = {
  args: {
    args: {
      values: [
          "1",
          "2",
          "3",
          "6",
          "7"
      ],
      selected: [
        false,
        false,
        false,
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSFolderTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: `
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`
  })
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
