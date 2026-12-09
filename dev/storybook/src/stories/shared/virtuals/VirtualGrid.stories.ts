import { type Component, defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { addSubcomponentsArgTypes } from "@/utils/properties";
import { isInVisibleArea, rendersDownToVisibleBottom } from "@/utils/visibility";

import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

import VirtualGridFill from "./examples/VirtualGridFill.vue";
import VirtualGridFillSource from "./examples/VirtualGridFill.vue?raw";
import VirtualGridInPage from "./examples/VirtualGridInPage.vue";
import VirtualGridInPageSource from "./examples/VirtualGridInPage.vue?raw";
import VirtualGridInEntityView from "./examples/VirtualGridInEntityView.vue";
import VirtualGridInEntityViewSource from "./examples/VirtualGridInEntityView.vue?raw";
import VirtualGridInFadeOut from "./examples/VirtualGridInFadeOut.vue";
import VirtualGridInFadeOutSource from "./examples/VirtualGridInFadeOut.vue?raw";
import VirtualGridScrollToIndex from "./examples/VirtualGridScrollToIndex.vue";
import VirtualGridScrollToIndexSource from "./examples/VirtualGridScrollToIndex.vue?raw";
import VirtualGridWideColumns from "./examples/VirtualGridWideColumns.vue";
import VirtualGridWideColumnsSource from "./examples/VirtualGridWideColumns.vue?raw";
import VirtualGridWideColumnsInFadeOut from "./examples/VirtualGridWideColumnsInFadeOut.vue";
import VirtualGridWideColumnsInFadeOutSource from "./examples/VirtualGridWideColumnsInFadeOut.vue?raw";

const columns = [
  { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
  { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
  { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
  { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
  { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
  { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
];

const items = Array.from({ length: 1000 }, (_, index) => ({
  id: index.toString(),
  label: `Item ${index + 1}`,
  code: `item-${index + 1}`,
  type: index % 2 === 0 ? "Type A" : "Type B",
  connectivity: index % 2 === 0 ? "Online" : "Offline",
  status: index % 2 === 0 ? "Active" : "Inactive",
  alerts: index % 3 === 0 ? "Alert" : ""
}));

// Les args de la meta (props requises du composant) sont passés à la story : sans `inheritAttrs: false`,
// ils retomberaient en attributs sur la racine de l'exemple.
const renderExample = (example: Component) => () => defineComponent({
  inheritAttrs: false,
  render: () => h(example)
});

// La fausse barre de défilement horizontal : masquée hors survol ; au survol, collée au bas de la partie visible
// de la grille (`visibleBottom`), sur toute sa largeur, et synchronisée avec le défilement du contenu ; elle y reste
// pendant le défilement vertical (`scrollBy`), sans suivre le contenu le temps d'une transition ; masquée de nouveau
// quand le bas de la grille, et donc sa vraie barre, devient visible (`scrollToGridBottom`).
const checkFakeScrollbar = async (
  canvasElement: HTMLElement,
  userEvent: { hover: (element: Element) => Promise<void> },
  visibleBottom: () => number,
  scrollBy: (pixels: number) => void,
  scrollToGridBottom: () => void
) => {
  const grid = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
  const content = grid.querySelector(".fs-fade-out") as HTMLElement;
  const scrollbar = grid.querySelector(".fs-virtual-grid__scrollbar-container") as HTMLElement;
  const isAtVisibleBottom = () => Math.abs(scrollbar.getBoundingClientRect().bottom - visibleBottom()) <= 1;
  const nextFrames = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  await expect(scrollbar).not.toBeVisible();

  await userEvent.hover(grid);
  await waitFor(() => expect(scrollbar).toBeVisible());
  const bar = scrollbar.getBoundingClientRect();
  const gridRect = grid.getBoundingClientRect();
  await expect(isAtVisibleBottom()).toBe(true);
  await expect(Math.abs(bar.left - gridRect.left)).toBeLessThanOrEqual(1);
  await expect(Math.abs(bar.width - gridRect.width)).toBeLessThanOrEqual(1);
  await expect(scrollbar.scrollWidth).toBeGreaterThan(scrollbar.clientWidth);

  scrollbar.scrollLeft = 300;
  await waitFor(() => expect(content.scrollLeft).toBe(300));

  // Lu deux frames après le défilement, pas avec `waitFor` : une barre qui revient en place après coup échoue.
  scrollBy(600);
  await nextFrames();
  await expect(isAtVisibleBottom()).toBe(true);

  scrollToGridBottom();
  await waitFor(() => expect(scrollbar).not.toBeVisible());
};

const meta = {
  title: "Shared/Components/Virtuals/VirtualGrid",
  component: FSVirtualGrid,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSCol], FSVirtualGrid)
  },
  args: {
    items,
    columns,
    rowHeight: 40,
    gap: 10,
    height: 400
  }
} satisfies Meta<typeof FSVirtualGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 1")).toBeVisible();
    await expect(canvas.queryByText("Item 1000")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-grid .fs-fade-out") as HTMLElement;
    scroller.scrollTop = scroller.scrollHeight;

    await waitFor(() => expect(canvas.getByText("Item 1000")).toBeVisible());
    await expect(canvas.queryByText("Item 1")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualGrid },
    setup() {
      return { args };
    },
    template: `<FSVirtualGrid v-bind="args" />`
  })
};

export const Fill: Story = {
  render: renderExample(VirtualGridFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridFillSource } } }
};

export const InPage: Story = {
  render: renderExample(VirtualGridInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInPageSource } } }
};

export const InEntityView: Story = {
  render: renderExample(VirtualGridInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInEntityViewSource } } },
  // Masquer les blocs au-dessus fait remonter la liste sans aucun scroll : elle doit rendre ce qui apparaît en bas.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
    const items = () => [...list.querySelectorAll(".fs-virtual-grid__row")];

    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));
  }
};

export const InFadeOut: Story = {
  render: renderExample(VirtualGridInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInFadeOutSource } } }
};

export const WideColumns: Story = {
  render: renderExample(VirtualGridWideColumns),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridWideColumnsSource } } },
  // La page défile : la partie visible de la grille s'arrête au bas de l'écran.
  play: async ({ canvasElement, userEvent }) => {
    await checkFakeScrollbar(
      canvasElement,
      userEvent,
      () => window.innerHeight,
      pixels => window.scrollBy(0, pixels),
      () => window.scrollTo(0, document.documentElement.scrollHeight)
    );
  }
};

export const WideColumnsInFadeOut: Story = {
  render: renderExample(VirtualGridWideColumnsInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridWideColumnsInFadeOutSource } } },
  // Le FSFadeOut défile : la partie visible de la grille s'arrête au bas du FSFadeOut.
  play: async ({ canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    await checkFakeScrollbar(
      canvasElement,
      userEvent,
      () => scrollingArea.getBoundingClientRect().bottom,
      pixels => { scrollingArea.scrollTop += pixels; },
      () => { scrollingArea.scrollTop = scrollingArea.scrollHeight; }
    );
  }
};

export const ScrollToIndex: Story = {
  render: renderExample(VirtualGridScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridScrollToIndexSource } } },
  // La grille défile jusqu'à la ligne, qui reste sous l'en-tête.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-grid .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 500" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 500"), scrollingArea)).toBe(true));
    const header = canvasElement.querySelector(".fs-virtual-grid__header") as HTMLElement;
    await expect(canvas.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(header.getBoundingClientRect().bottom - 1);
  }
};
