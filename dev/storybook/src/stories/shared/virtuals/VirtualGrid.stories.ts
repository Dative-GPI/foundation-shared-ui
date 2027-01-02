import { type Component, defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fireEvent, waitFor, within } from "storybook/test";

import { addSubcomponentsArgTypes } from "@/utils/properties";
import { isInVisibleArea, rendersDownToVisibleBottom } from "@/utils/visibility";

import { dragColumn, dropColumn, shownColumnWidths } from "../../utils/columns";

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
import VirtualGridResizableColumns from "./examples/VirtualGridResizableColumns.vue";
import VirtualGridResizableColumnsSource from "./examples/VirtualGridResizableColumns.vue?raw";
import VirtualGridScrollToIndex from "./examples/VirtualGridScrollToIndex.vue";
import VirtualGridScrollToIndexSource from "./examples/VirtualGridScrollToIndex.vue?raw";
import VirtualGridScrollToIndexInPage from "./examples/VirtualGridScrollToIndexInPage.vue";
import VirtualGridScrollToIndexInPageSource from "./examples/VirtualGridScrollToIndexInPage.vue?raw";
import VirtualGridWideColumns from "./examples/VirtualGridWideColumns.vue";
import VirtualGridWideColumnsSource from "./examples/VirtualGridWideColumns.vue?raw";
import VirtualGridWideColumnsInFadeOut from "./examples/VirtualGridWideColumnsInFadeOut.vue";
import VirtualGridWideColumnsInFadeOutSource from "./examples/VirtualGridWideColumnsInFadeOut.vue?raw";

const columns = [
  { text: "Label", value: "label", width: 200, grow: true },
  { text: "Code", value: "code", width: 150, grow: true },
  { text: "Type", value: "type", width: 150 },
  { text: "Connectivity", value: "connectivity", width: 150 },
  { text: "Status", value: "status", width: 150 },
  { text: "Alerts", value: "alerts", width: 150 }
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

// Sans hauteur, la grille défile avec son parent dans une scène collée en haut de la partie visible, et sa barre
// de défilement horizontal est collée en bas de la partie visible dès que la grille y apparaît, avant tout défilement.
// Ni l'en-tête ni la barre n'attendent de JS : lus juste après le défilement, sans attendre une image, ils sont déjà
// en haut et en bas de la partie visible. Les lignes, décalées ensuite, sont à leur place (Item n à n lignes du haut
// de la grille), défilent horizontalement avec l'en-tête et la barre, et la dernière est entière au-dessus de la
// barre au bout du défilement.
const checkStickyStage = async (
  canvasElement: HTMLElement,
  visibleArea: () => { top: number; bottom: number },
  scrollBy: (pixels: number) => void,
  scrollToEnd: () => void
) => {
  const grid = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
  const stage = grid.querySelector(":scope > .fs-fade-out") as HTMLElement;
  const header = grid.querySelector(".fs-virtual-grid__header") as HTMLElement;
  const scrollbar = grid.querySelector(".fs-virtual-grid__scrollbar") as HTMLElement;
  const rowSize = 50;
  const gap = (a: number, b: number) => Math.abs(a - b);
  const rows = () => [...grid.querySelectorAll(".fs-virtual-grid__row")] as HTMLElement[];
  const misplacedRows = () => rows().filter(row => {
    const number = Number(row.textContent?.match(/Item (\d+)/)?.[1]);
    return gap(row.getBoundingClientRect().top, grid.getBoundingClientRect().top + number * rowSize) > 1;
  });

  await waitFor(() => expect(scrollbar).toBeVisible());
  await expect(gap(scrollbar.getBoundingClientRect().bottom, visibleArea().bottom)).toBeLessThanOrEqual(1);
  await expect(scrollbar.scrollWidth).toBeGreaterThan(scrollbar.clientWidth);
  await expect(stage.offsetHeight).toBe(stage.clientHeight);

  scrollBy(600);
  await expect(gap(header.getBoundingClientRect().top, visibleArea().top)).toBeLessThanOrEqual(1);
  await expect(gap(scrollbar.getBoundingClientRect().bottom, visibleArea().bottom)).toBeLessThanOrEqual(1);
  await waitFor(() => expect(misplacedRows()).toEqual([]));
  // Le navigateur déplace les lignes tout de suite ; celles qui entrent dans la partie visible se rendent à l'événement
  // `scroll`, jusqu'en bas de celle-ci.
  await waitFor(() => expect(rows().some(row => row.getBoundingClientRect().bottom >= visibleArea().bottom - 1)).toBe(true));

  scrollbar.scrollLeft = 300;
  await waitFor(() => expect(stage.scrollLeft).toBe(300));
  await expect(gap(header.children[0].getBoundingClientRect().left, rows()[0].children[0].getBoundingClientRect().left)).toBeLessThanOrEqual(1);
  await expect(header.children[0].getBoundingClientRect().left).toBeLessThan(stage.getBoundingClientRect().left - 200);
  stage.scrollLeft = 100;
  await waitFor(() => expect(scrollbar.scrollLeft).toBe(100));
  // Un défilement animé (molette avec défilement fluide) va jusqu'au bout, sur la scène comme sur la barre :
  // la synchronisation de l'autre élément ne l'interrompt pas.
  stage.scrollBy({ left: 600, behavior: "smooth" });
  await waitFor(() => expect(stage.scrollLeft).toBe(700));
  await waitFor(() => expect(scrollbar.scrollLeft).toBe(700));
  scrollbar.scrollBy({ left: -600, behavior: "smooth" });
  await waitFor(() => expect(scrollbar.scrollLeft).toBe(100));
  await waitFor(() => expect(stage.scrollLeft).toBe(100));

  scrollToEnd();
  await waitFor(() => expect(within(grid).getByText("Item 200").getBoundingClientRect().bottom).toBeLessThanOrEqual(scrollbar.getBoundingClientRect().top + 1));
  await expect(gap(header.getBoundingClientRect().top, visibleArea().top)).toBeLessThanOrEqual(1);
  await expect(gap(scrollbar.getBoundingClientRect().bottom, grid.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1);
  await expect(misplacedRows()).toEqual([]);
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
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInPageSource } } },
  // Les colonnes tiennent dans la largeur : pas de barre de défilement horizontal.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 1")).toBeVisible();
    await expect(canvasElement.querySelector(".fs-virtual-grid__scrollbar")).not.toBeVisible();
  }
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

    // La vue défile au-delà du haut de la liste : l'en-tête reste visible sous le titre collé, que la vue lui donne.
    const view = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    view.scrollTop = list.offsetTop + 2000;
    const header = list.querySelector(".fs-virtual-grid__header") as HTMLElement;
    await waitFor(() => {
      const rect = header.getBoundingClientRect();
      const shown = document.elementFromPoint(rect.left + 10, rect.top + rect.height / 2);
      expect(header.contains(shown)).toBe(true);
    });
  }
};

export const InFadeOut: Story = {
  render: renderExample(VirtualGridInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInFadeOutSource } } }
};

export const WideColumns: Story = {
  render: renderExample(VirtualGridWideColumns),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridWideColumnsSource } } },
  // La page défile : la partie visible est l'écran.
  play: async ({ canvasElement }) => {
    await checkStickyStage(
      canvasElement,
      () => ({ top: 0, bottom: window.innerHeight }),
      pixels => window.scrollBy(0, pixels),
      () => window.scrollTo(0, document.documentElement.scrollHeight)
    );
  }
};

export const WideColumnsInFadeOut: Story = {
  render: renderExample(VirtualGridWideColumnsInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridWideColumnsInFadeOutSource } } },
  // Le FSFadeOut défile : la partie visible est la sienne.
  play: async ({ canvasElement }) => {
    const scrollingArea = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    await checkStickyStage(
      canvasElement,
      () => scrollingArea.getBoundingClientRect(),
      pixels => { scrollingArea.scrollTop += pixels; },
      () => { scrollingArea.scrollTop = scrollingArea.scrollHeight; }
    );
  }
};

// Au départ, les colonnes remplissent la grille. Dès que l'utilisateur tire le bord droit de l'une d'elles, chacune garde
// la largeur qu'elle a à l'écran, et seule celle qu'il tient change : les suivantes se décalent, sans rétrécir ni s'étirer.
export const ResizableColumns: Story = {
  render: renderExample(VirtualGridResizableColumns),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridResizableColumnsSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await canvas.findByText("Item 1");
    const scroller = canvasElement.querySelector(".fs-virtual-grid .fs-fade-out") as HTMLElement;
    const header = canvasElement.querySelector(".fs-virtual-grid__header") as HTMLElement;
    const row = canvas.getByText("Item 1").closest("[role=row]") as HTMLElement;
    const lefts = (cells: Element) => [...cells.children].map(cell => Math.round(cell.getBoundingClientRect().left));
    const [label, code, type, status] = shownColumnWidths(canvas);
    await expect(scroller.scrollWidth).toBe(scroller.clientWidth);

    // Sinon, Safari sélectionne le texte que le geste survole.
    await expect(await fireEvent.mouseDown(canvas.getByRole("separator", { name: "Resize Label" }))).toBe(false);

    // Elle suit le pointeur pendant le geste, et les cellules suivent l'en-tête.
    await dragColumn(userEvent, canvas.getByRole("separator", { name: "Resize Label" }), 100);
    await expect(shownColumnWidths(canvas)).toEqual([label + 100, code, type, status]);
    await expect(lefts(row)).toEqual(lefts(header));
    await dropColumn(userEvent);
    await expect(shownColumnWidths(canvas)).toEqual([label + 100, code, type, status]);
    await expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);

    // Rétrécie, elle laisse la place libre à droite, et s'arrête à la largeur minimale.
    await dragColumn(userEvent, canvas.getByRole("separator", { name: "Resize Code" }), -2000);
    await dropColumn(userEvent);
    await expect(shownColumnWidths(canvas)).toEqual([label + 100, 100, type, status]);

    // Le clavier atteint une poignée hors de la partie visible : l'en-tête défile jusqu'à elle, et les lignes avec lui.
    await dragColumn(userEvent, canvas.getByRole("separator", { name: "Resize Label" }), 2000);
    await dropColumn(userEvent);
    canvas.getByRole("separator", { name: "Resize Status" }).focus();
    await waitFor(() => expect(scroller.scrollLeft).toBeGreaterThan(0));
    await expect(lefts(row)).toEqual(lefts(header));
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

export const ScrollToIndexInPage: Story = {
  render: renderExample(VirtualGridScrollToIndexInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridScrollToIndexInPageSource } } },
  // Sans hauteur, c'est la page qui défile jusqu'à la ligne, qui reste sous l'en-tête collé en haut de l'écran.
  // La scène de la grille ne défile jamais verticalement : ses lignes resteraient décalées ensuite.
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.queryByText("Item 500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 500" }));

    const grid = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 500"), grid)).toBe(true));
    const header = canvasElement.querySelector(".fs-virtual-grid__header") as HTMLElement;
    await expect(Math.abs(header.getBoundingClientRect().top)).toBeLessThanOrEqual(1);
    await expect(canvas.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(header.getBoundingClientRect().bottom - 1);
    await expect((grid.querySelector(":scope > .fs-fade-out") as HTMLElement).scrollTop).toBe(0);
  }
};
