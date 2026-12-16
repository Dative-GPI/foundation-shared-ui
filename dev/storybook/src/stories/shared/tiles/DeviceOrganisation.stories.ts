import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";

import FSDeviceOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDeviceOrganisationTileUI.vue";

import DeviceOrganisationVariations from "./examples/DeviceOrganisationVariations.vue";
import DeviceOrganisationVariationsSource from "./examples/DeviceOrganisationVariations.vue?raw";
import DeviceOrganisationImageless from "./examples/DeviceOrganisationImageless.vue";
import DeviceOrganisationImagelessSource from "./examples/DeviceOrganisationImageless.vue?raw";

const meta = {
  title: "Shared/Components/Tiles/DeviceOrganisation",
  component: FSDeviceOrganisationTileUI,
  tags: ["autodocs"],
  argTypes: {
    onClick: { action: "clicked" }
  },
} satisfies Meta<typeof FSDeviceOrganisationTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Device",
    code: "DEV-001",
    modelStatuses: [],
    deviceStatuses: []
  }
};

export const Variations: Story = {
  render: () => h(DeviceOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DeviceOrganisationVariationsSource } } }
}

export const Imageless: Story = {
  render: () => h(DeviceOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: DeviceOrganisationImagelessSource } } }
}