import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { findTileCheckbox } from "../../utils/selection";

import FSDeviceOrganisationTile from "@dative-gpi/foundation-core-components/components/tiles/FSDeviceOrganisationTile.vue";

const meta = {
  title: 'Core/Components/Tiles/DeviceOrganisation',
  component: FSDeviceOrganisationTile,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDeviceOrganisationTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variations: Story = {
  args: {
    args: {
      values: [
          "1",
          "2",
          "3"
      ],
      selected: [
        false,
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSDeviceOrganisationTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: `
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`
  })
}

// Le parent reçoit un seul update:modelValue par clic.
export const SelectionEmitsOnce: Story = {
  args: {
    deviceOrganisationId: "1",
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
