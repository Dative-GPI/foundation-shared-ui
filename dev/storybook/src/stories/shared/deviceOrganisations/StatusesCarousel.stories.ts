import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import type { FSDeviceStatus, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";
import FSStatusesCarousel from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSStatusesCarousel.vue";

// Quatre statuts sans `groupBy` (un seul groupe chacun, leur valeur par défaut) et un statut groupé par zone, dont
// l'équipement a cinq groupes : plus qu'une page n'en tient, en taille mobile (icônes de 20 px) comme en taille normale.
const SINGLE_STATUSES: FSModelStatus[] = [
  { id: "power", label: "Power", index: 0, groupById: null, showDefault: true, iconDefault: "mdi-power-standby", colorDefault: "#33FF33", visible: true },
  { id: "door", label: "Door", index: 1, groupById: null, showDefault: true, iconDefault: "mdi-door-closed", colorDefault: "#3366FF", visible: true },
  { id: "battery", label: "Battery", index: 2, groupById: null, showDefault: true, iconDefault: "mdi-battery-high", colorDefault: "#33CC66", visible: true },
  { id: "light", label: "Light", index: 3, groupById: null, showDefault: true, iconDefault: "mdi-lightbulb-on", colorDefault: "#FFCC33", visible: true }
];
const GROUPED_STATUS: FSModelStatus = {
  id: "temperature", label: "Temperature", index: 4, groupById: "zone", groupByLabel: "Zone", showDefault: false, iconDefault: null, colorDefault: null, visible: true
};
const DEVICE_STATUSES: FSDeviceStatus[] = [{
  modelStatusId: "temperature",
  statusGroups: [
    { label: "Zone A", groupByValue: "A", value: "21", unit: "°C", icon: "mdi-thermometer", color: "#33CC66" },
    { label: "Zone B", groupByValue: "B", value: "35", unit: "°C", icon: "mdi-thermometer-alert", color: "#FF3333" },
    { label: "Zone C", groupByValue: "C", value: "4", unit: "°C", icon: "mdi-thermometer-low", color: "#3366FF" },
    { label: "Zone D", groupByValue: "D", value: "28", unit: "°C", icon: "mdi-thermometer-high", color: "#FFCC33" },
    { label: "Zone E", groupByValue: "E", value: null, unit: "°C", icon: "mdi-thermometer-off", color: "#999999" }
  ]
}];

const meta = {
  title: "Shared/Components/DeviceOrganisations/StatusesCarousel",
  component: FSStatusesCarousel,
  tags: ["autodocs"],
  args: {
    modelStatuses: [...SINGLE_STATUSES, GROUPED_STATUS],
    deviceStatuses: DEVICE_STATUSES
  }
} satisfies Meta<typeof FSStatusesCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

// Un statut par page, avec tous ses groupes.
export const Default: Story = {};

// Trois statuts par page, dans la place d'une cellule de la colonne Statut de la liste des équipements (166 px, moins
// ses marges) : les statuts sans `groupBy`, puis les cinq zones du statut groupé, sur deux pages. Aucune page ne
// déborde, et les flèches restent à leur place d'une page à l'autre.
export const StatusesPerPage: Story = {
  args: {
    statusesPerPage: 3
  },
  decorators: [() => ({ template: `<div data-status-cell style="width: 150px; overflow: hidden"><story /></div>` })],
  play: async ({ canvasElement, userEvent }) => {
    const icon = (name: string) => canvasElement.querySelector(`.${name}`);
    const cell = canvasElement.querySelector<HTMLElement>("[data-status-cell]")!;
    // Les statuts sont aussi des boutons (ils ouvrent leur menu) : les flèches se trouvent par leur chevron.
    const arrows = () => ["mdi-chevron-left", "mdi-chevron-right"].map(name => Math.round(icon(name)!.closest("button")!.getBoundingClientRect().x));
    const pages = [
      ["mdi-power-standby", "mdi-door-closed", "mdi-battery-high"],
      ["mdi-lightbulb-on"],
      ["mdi-thermometer", "mdi-thermometer-alert", "mdi-thermometer-low"],
      ["mdi-thermometer-high", "mdi-thermometer-off"]
    ];

    for (const name of pages[0]) {
      await waitFor(() => expect(icon(name)).toBeVisible());
    }
    const firstArrows = arrows();
    for (const names of pages.slice(1)) {
      await userEvent.click(icon("mdi-chevron-right")!.closest("button")!);
      for (const name of names) {
        await waitFor(() => expect(icon(name)).toBeVisible());
      }
      // `FSWindow` cache ce qui dépasse le temps de changer de page : une page trop large ne déborde qu'ensuite.
      await waitFor(() => expect(getComputedStyle(canvasElement.querySelector(".fs-window")!).overflow).toBe("visible"));
      await expect(cell.scrollWidth).toBe(cell.clientWidth);
      await expect(arrows()).toEqual(firstArrows);
    }
  }
};

// Des statuts qui tiennent sur une page : tous côte à côte, sans flèches.
export const StatusesOnOnePage: Story = {
  args: {
    modelStatuses: SINGLE_STATUSES.slice(0, 3),
    deviceStatuses: [],
    statusesPerPage: 3
  },
  play: async ({ canvasElement }) => {
    for (const name of ["mdi-power-standby", "mdi-door-closed", "mdi-battery-high"]) {
      await expect(canvasElement.querySelector(`.${name}`)).toBeVisible();
    }
    await expect(canvasElement.querySelector(".mdi-chevron-left, .mdi-chevron-right")).toBeNull();
  }
};
