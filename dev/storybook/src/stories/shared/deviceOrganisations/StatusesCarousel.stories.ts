import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";
import { h, nextTick } from "vue";

import type { FSDeviceStatus, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";
import FSStatusesCarousel from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSStatusesCarousel.vue";

import StatusesCarouselSize from "./examples/StatusesCarouselSize.vue";
import StatusesCarouselSizeSource from "./examples/StatusesCarouselSize.vue?raw";

// Quatre statuts sans `groupBy` (un seul groupe chacun, leur valeur par défaut) et un statut groupé par zone, dont
// l'équipement a cinq groupes.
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

// Trois statuts par page : les statuts sans `groupBy`, puis les cinq zones du statut groupé, sur deux pages.
export const StatusesPerPage: Story = {
  args: {
    statusesPerPage: 3
  },
  play: async ({ canvasElement, userEvent }) => {
    const icon = (name: string) => canvasElement.querySelector(`.${name}`);
    const pages = [
      ["mdi-power-standby", "mdi-door-closed", "mdi-battery-high"],
      ["mdi-lightbulb-on"],
      ["mdi-thermometer", "mdi-thermometer-alert", "mdi-thermometer-low"],
      ["mdi-thermometer-high", "mdi-thermometer-off"]
    ];
    for (const [index, names] of pages.entries()) {
      for (const name of names) {
        await waitFor(() => expect(icon(name)).toBeVisible());
      }
      // Une page n'est rendue qu'une fois affichée : la suivante n'existe pas encore.
      for (const name of pages[index + 1] ?? []) {
        await expect(icon(name)).toBeNull();
      }
      // Les statuts sont aussi des boutons (ils ouvrent leur menu) : la flèche se trouve par son chevron.
      await userEvent.click(icon("mdi-chevron-right")!.closest("button")!);
    }
  }
};

// Des carrousels de la même taille, celle qu'il faut au plus large (`useStatusesCarouselSize`). La largeur calculée est
// exactement celle que prend une page pleine, sur un écran normal comme sur un petit : rien ne déborde, et les flèches
// restent à leur place d'une page à l'autre.
export const CommonSize: Story = {
  render: () => h(StatusesCarouselSize),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusesCarouselSizeSource } } },
  play: async ({ canvasElement, userEvent }) => {
    const carousels = [...canvasElement.querySelectorAll<HTMLElement>("[data-carousel]")];
    // Le nombre de statuts de chaque page de chaque équipement, six au plus.
    const pages = [[2], [4, 5], [1, 6, 2]];

    const boxes = (elements: Iterable<Element>) => [...elements].map(element => element.getBoundingClientRect()).filter(box => box.width > 0);
    const arrows = (carousel: Element) => ["mdi-chevron-left", "mdi-chevron-right"].map(name => carousel.querySelector(`.${name}`)!.closest("button")!);

    // La taille des icônes suit la largeur extérieure de la fenêtre (`useBreakpoints`), que l'on simule.
    const outerWidth = Object.getOwnPropertyDescriptor(window, "outerWidth")!;
    const resizeScreen = (descriptor: PropertyDescriptor) => {
      Object.defineProperty(window, "outerWidth", descriptor);
      window.dispatchEvent(new Event("resize"));
    };

    const widths: number[] = [];
    try {
      for (const screenWidth of [1400, 414]) {
        resizeScreen({ configurable: true, value: screenWidth });
        await nextTick();
        widths.push(carousels[0].clientWidth);
        await expect(new Set(carousels.map(carousel => carousel.clientWidth)).size).toBe(1);
        await expect(carousels[0].querySelector(".mdi-chevron-right")).toBeNull();

        for (const [index, counts] of pages.entries()) {
          const carousel = carousels[index];
          const positions = () => arrows(carousel).map(arrow => arrow.getBoundingClientRect().x);
          const firstPositions = counts.length > 1 ? positions() : null;
          for (const count of counts) {
            const statuses = () => boxes(carousel.querySelectorAll(".fs-color-icon"));
            await waitFor(() => expect(statuses()).toHaveLength(count));
            if (firstPositions != null) {
              const slider = carousel.querySelector(".fs-window")!;
              // `FSWindow` cache ce qui dépasse le temps de changer de page : une page trop large ne déborde qu'ensuite.
              await waitFor(() => expect(getComputedStyle(slider).overflow).toBe("visible"));
              await expect(positions()).toEqual(firstPositions);
              if (count === 6) {
                await expect(statuses().at(-1)!.right - statuses()[0].left).toBe(slider.clientWidth);
              }
              await userEvent.click(arrows(carousel)[1]);
            }
            await expect(carousel.scrollWidth).toBe(carousel.clientWidth);
          }
        }
      }
    }
    finally {
      resizeScreen(outerWidth);
    }
    // Les icônes ont bien changé de taille avec l'écran.
    await expect(widths[0]).toBeGreaterThan(widths[1]);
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
