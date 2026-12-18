import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { isHeaderShown } from "@/utils/visibility";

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

// La vue défile loin dans la table : son en-tête reste visible, collé sous le titre de la vue, que personne n'a mesuré.
const scrollIntoTable = async (canvasElement: HTMLElement): Promise<void> => {
  const view = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
  const grid = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
  view.scrollTop = grid.offsetTop + 2000;
  await waitFor(() => expect(isHeaderShown(grid)).toBe(true));
};

// La page d'un équipement : titre, état, onglets, puis la table des alertes, qui défile avec la page.
export const DevicePageView: Story = {
  name: "Device page",
  render: () => h(DevicePage),
  parameters: { layout: "fullscreen", docs: { source: { code: DevicePageSource } } },
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Pressure above threshold 1")).toBeVisible();
    await scrollIntoTable(canvasElement);
  }
};

// La page des équipements : titre, onglets, puis la liste des équipements.
export const DevicesListPageView: Story = {
  name: "Devices list page",
  render: () => h(DevicesListPage),
  parameters: { layout: "fullscreen", docs: { source: { code: DevicesListPageSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(await canvas.findByText("Device 1", {}, { timeout: 5000 })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    await canvas.findByRole("table");
    await scrollIntoTable(canvasElement);
  }
};
