import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { requestedUrls } from "@/plugins/axiosmock";
import { isHeaderShown } from "@/utils/visibility";

import AlertsPage from "./examples/AlertsPage.vue";
import AlertsPageSource from "./examples/AlertsPage.vue?raw";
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
    await expect((await canvas.findAllByText("Subscribed power exceeded", {}, { timeout: 5000 }))[0]).toBeVisible();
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

// La page des alertes (maquette « Liste des alertes ») : titre, onglets, puis la liste des alertes d'une période.
export const AlertsPageView: Story = {
  name: "Alerts page",
  render: () => h(AlertsPage),
  parameters: { layout: "fullscreen", docs: { source: { code: AlertsPageSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect((await canvas.findAllByText("Subscribed power exceeded", {}, { timeout: 5000 }))[0]).toBeVisible();
    await scrollIntoTable(canvasElement);

    // La période et les deux cases demandent d'autres alertes au serveur.
    const lastRequest = () => new URLSearchParams(requestedUrls(/\/alerts\?/).at(-1)!.split("?")[1]);
    await expect(lastRequest().get("startDate")).toBe("now - 1w");
    await expect(lastRequest().has("acknowledged")).toBe(false);
    await userEvent.click(canvas.getByRole("button", { name: "Not acknowledged only" }));
    await waitFor(() => expect(lastRequest().get("acknowledged")).toBe("false"));
    const weeks = canvas.getByDisplayValue("1");
    await userEvent.clear(weeks);
    await userEvent.type(weeks, "2");
    await waitFor(() => expect(lastRequest().get("startDate")).toBe("now - 2w"), { timeout: 5000 });
  }
};
