import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import DevicePage from "./examples/DevicePage.vue";
import DevicePageSource from "./examples/DevicePage.vue?raw";
import DevicesListPage from "./examples/DevicesListPage.vue";
import DevicesListPageSource from "./examples/DevicesListPage.vue?raw";

// Les pages standard de DAT'Foundation, reproduites pour voir la table virtuelle dans son vrai contexte : sous le titre
// collé d'une vue, dans des onglets, plus bas que le haut de la page.
const meta = {
  title: "Tests/VirtualTable/Pages",
  tags: ["!autodocs", "!manifest"]
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

// La page d'un équipement : titre, état, onglets, puis la table des alertes, qui défile avec la page.
export const DevicePageView: Story = {
  name: "Device page",
  render: () => h(DevicePage),
  parameters: { layout: "fullscreen", docs: { source: { code: DevicePageSource } } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Pressure above threshold 1")).toBeVisible();
  }
};

// La page des équipements : titre, onglets, puis la liste des équipements.
export const DevicesListPageView: Story = {
  name: "Devices list page",
  render: () => h(DevicesListPage),
  parameters: { layout: "fullscreen", docs: { source: { code: DevicesListPageSource } } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Device 1", {}, { timeout: 5000 })).toBeVisible();
  }
};
