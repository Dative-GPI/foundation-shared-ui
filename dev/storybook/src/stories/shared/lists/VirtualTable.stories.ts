import { defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, screen, spyOn, waitFor, within } from "storybook/test";

import router from "@/plugins/router";
import { untilClickable, verticalScroller } from "@/utils/visibility";

import { dragColumn, dropColumn, shownColumnWidths } from "../../utils/columns";
import { checkboxOf, checkboxState } from "../../utils/selection";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSVirtualTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSVirtualTableUI.vue";

import VirtualTableCellSlot from "./examples/VirtualTableCellSlot.vue";
import VirtualTableCellSlotSource from "./examples/VirtualTableCellSlot.vue?raw";
import VirtualTableFilterSlot from "./examples/VirtualTableFilterSlot.vue";
import VirtualTableFilterSlotSource from "./examples/VirtualTableFilterSlot.vue?raw";
import VirtualTableToolbarSlots from "./examples/VirtualTableToolbarSlots.vue";
import VirtualTableToolbarSlotsSource from "./examples/VirtualTableToolbarSlots.vue?raw";

const headers = [
  { text: "Label", value: "label", index: 0, hidden: false },
  { text: "Code", value: "code", index: 1, hidden: false, width: 160 },
  { text: "Model", value: "model", index: 2, hidden: false }
];

const devices = Array.from({ length: 1000 }, (_, index) => ({
  id: index.toString(),
  label: `Device ${index + 1}`,
  code: `D-${index + 1}`,
  model: index % 2 === 0 ? "Pump" : "Valve"
}));

// Une colonne triable, une colonne filtrable, et les valeurs du filtre, que la liste fournit.
const criteriaHeaders = [
  { text: "Label", value: "label", index: 0, hidden: false, sortable: true },
  { text: "Code", value: "code", index: 1, hidden: false, width: 160 },
  { text: "Model", value: "model", index: 2, hidden: false, filterable: true }
];

const modelFilters = {
  model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: false }]
};

// En construction : seules les listes pilotes l'utilisent (équipements, alertes). `!manifest` la garde hors de la doc servie
// aux agents, qui la proposeraient à la place de FSDataTableUI.
const meta = {
  title: "Shared/Components/Lists/VirtualTable",
  component: FSVirtualTableUI,
  tags: ["autodocs", "!manifest"],
  args: {
    headers,
    items: devices,
    height: 400
  }
} satisfies Meta<typeof FSVirtualTableUI>;

export default meta;

type Story = StoryObj<typeof meta>;

// Seules les lignes visibles sont rendues, et la table dit lesquelles à chaque défilement.
export const Default: Story = {
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
};

// Les lignes ne sont pas encore arrivées : la table le montre, et ne dit pas que la liste est vide.
export const Loading: Story = {
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
};

export const Empty: Story = {
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    // Les cases à cocher, puis les trois colonnes.
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(4);
  }
};

// Une ligne `null` n'est pas encore reçue : elle a déjà sa place, et les autres restent à la leur.
export const RowsNotReceived: Story = {
  args: {
    items: devices.map((device, index) => index > 1 && index < 6 ? null : device),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const row = (await canvas.findByText("Device 7")).closest("[role=row]");
    await expect(row).toHaveAttribute("aria-rowindex", "8");
    const waitingRows = canvas.getAllByRole("row", { busy: true });
    await expect(waitingRows).toHaveLength(4);
    // L'attente se voit sur toute la ligne, pas seulement sous la case à cocher.
    await expect(waitingRows[0].firstElementChild?.getBoundingClientRect().width).toBe(waitingRows[0].getBoundingClientRect().width);
    // Un lecteur d'écran n'annonce pas une alerte de chargement par ligne.
    await expect(canvas.queryAllByRole("alert")).toEqual([]);
    // Une ligne pas encore reçue n'a rien à signaler.
    await userEvent.click(canvas.getAllByRole("row", { busy: true })[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();
  }
};

// Les titres des colonnes de la liste, dans l'ordre où ils s'affichent.
const columnTitles = (canvas: { getAllByRole: (role: string) => HTMLElement[] }) => canvas.getAllByRole("columnheader")
  .map(header => header.getAttribute("aria-label"))
  .filter(title => title != null);

// Les colonnes s'affichent selon leur `index`, sans celles qui sont masquées.
export const HiddenAndMovedColumns: Story = {
  args: {
    headers: [
      { text: "Label", value: "label", index: 1, hidden: false },
      { text: "Code", value: "code", index: 2, hidden: true },
      { text: "Model", value: "model", index: 0, hidden: false }
    ]
  },
  play: async ({ canvas }) => {
    await expect(columnTitles(canvas)).toEqual(["Model", "Label"]);
  }
};

// L'utilisateur tire une colonne par son en-tête, ou la déplace avec les flèches du clavier. La table lève toutes ses
// colonnes, une fois, avec leur nouvelle place. Une colonne que la liste ne laisse pas se déplacer (`movable`) reste en tête.
// Un simple clic sur le titre trie toujours. Survolé, l'en-tête est gris : ses boutons n'ont pas de fond à eux. La story tient
// lieu de v-model.
export const MovableColumns: Story = {
  args: {
    headers: [
      { text: "Label", value: "label", index: 0, hidden: false, sortable: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 160 },
      { text: "Model", value: "model", index: 2, hidden: false, sortable: true },
      { text: "Number", value: "id", index: 3, hidden: false, width: 100, movable: false, icon: "mdi-counter" }
    ],
    items: devices.slice(0, 20),
    filters: modelFilters,
    "onUpdate:headers": fn(),
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(columnTitles(canvas)).toEqual(["Number", "Label", "Code", "Model"]);
    await expect(canvas.queryByRole("button", { name: "Move Number" })).toBeNull();
    for (const name of ["Model", "Filter Model", "Options of Model", "Number"]) {
      const card = getComputedStyle(canvas.getByRole("button", { name }).firstElementChild!);
      const backgrounds = ["background", "hover-background", "active-background"].map(state => card.getPropertyValue(`--fs-card-${state}-color`));
      await expect([name, ...backgrounds]).toEqual([name, "transparent", "transparent", "transparent"]);
    }

    // Tirée par son titre, au-delà de la première : elle s'arrête juste après elle, et la liste n'est pas triée.
    await dragColumn(userEvent, canvas.getByRole("button", { name: "Model" }), -2000);
    await expect(args["onUpdate:headers"]).not.toHaveBeenCalled();
    await dropColumn(userEvent);
    await expect(args["onUpdate:headers"]).toHaveBeenCalledTimes(1);
    await expect((args["onUpdate:headers"] as ReturnType<typeof fn>).mock.lastCall?.[0]).toMatchObject([
      { value: "id", index: 0 }, { value: "model", index: 1 }, { value: "label", index: 2 }, { value: "code", index: 3 }
    ]);
    await waitFor(() => expect(columnTitles(canvas)).toEqual(["Number", "Model", "Label", "Code"]));
    await expect(within(canvas.getAllByRole("row")[1]).getAllByRole("cell").map(cell => cell.textContent?.trim())).toEqual(["", "0", "Pump", "Device 1", "D-1"]);
    await expect(args["onUpdate:sortBy"]).not.toHaveBeenCalled();

    canvas.getByRole("button", { name: "Move Model" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(columnTitles(canvas)).toEqual(["Number", "Label", "Model", "Code"]));
    await expect(canvas.getByRole("button", { name: "Move Model" })).toHaveFocus();

    await userEvent.click(canvas.getByRole("button", { name: "Model" }));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "model", order: "asc" });
    await expect(args["onUpdate:headers"]).toHaveBeenCalledTimes(2);
  }
};

// Les trois points d'une colonne, toujours visibles, ouvrent son menu : son tri, son filtre, et « Hide column ». Au bout de
// l'en-tête, un œil barré compte les colonnes masquées et les réaffiche à leur place. Masquer une colonne remet son filtre à
// zéro : il ne se voit plus. Une colonne que la liste garde (`hideable`), ou la seule affichée, ne se masque pas.
export const HiddenColumns: Story = {
  args: {
    headers: [
      { text: "Label", value: "label", index: 0, hidden: false, sortable: true, hideable: false },
      { text: "Code", value: "code", index: 1, hidden: false, width: 160 },
      { text: "Model", value: "model", index: 2, hidden: false, filterable: true }
    ],
    items: devices.slice(0, 20),
    filters: { model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: false }] },
    "onUpdate:headers": fn(),
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const hide = async (title: string) => {
      await userEvent.click(canvas.getByRole("button", { name: `Options of ${title}` }));
      const menu = within(await screen.findByRole("dialog", { name: title }));
      await userEvent.click(await untilClickable(await menu.findByRole("button", { name: "Hide column" })));
    };
    await expect(canvas.queryByRole("button", { name: /hidden column/ })).toBeNull();

    // « Label » se trie, donc elle a son menu, mais rien n'y propose de la masquer.
    await userEvent.click(canvas.getByRole("button", { name: "Options of Label" }));
    const labelMenu = within(await screen.findByRole("dialog", { name: "Label" }));
    await untilClickable(await labelMenu.findByRole("menuitemradio", { name: "From A to Z" }));
    await expect(labelMenu.queryByRole("button", { name: "Hide column" })).toBeNull();
    await userEvent.keyboard("{Escape}");

    await hide("Model");
    await waitFor(() => expect(columnTitles(canvas)).toEqual(["Label", "Code"]));
    await expect(args["onUpdate:headers"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
    await expect((args["onUpdate:filters"] as ReturnType<typeof fn>).mock.lastCall?.[0].model.map((option: { checked: boolean }) => option.checked)).toEqual([false, false]);

    // Le bouton est au bout de la table, y compris pendant qu'une colonne rétrécit : il a toute la place que les autres laissent.
    const left = (element: Element) => Math.round(element.getBoundingClientRect().left);
    const right = (element: Element) => Math.round(element.getBoundingClientRect().right);
    const table = canvasElement.querySelector(".fs-virtual-table")!;
    const scroller = canvasElement.querySelector(".fs-virtual-grid .fs-fade-out")!;
    const code = canvas.getByRole("columnheader", { name: "Code" });
    const eye = canvas.getByRole("button", { name: "1 hidden column(s)" });
    const eyeColumn = eye.closest("[role=columnheader]")!;
    await expect(right(eyeColumn)).toBe(right(table));
    await dragColumn(userEvent, canvas.getByRole("separator", { name: "Resize Label" }), -200);
    await expect([left(eyeColumn), right(eyeColumn)]).toEqual([right(code), right(table)]);
    await dropColumn(userEvent);
    await expect([left(eyeColumn), right(eyeColumn)]).toEqual([right(code), right(table)]);

    // Quand la table est plus étroite que ses colonnes, il défile avec elles, juste après la dernière.
    canvasElement.style.width = "300px";
    await waitFor(() => expect(right(table)).toBeLessThanOrEqual(300));
    await expect(left(eyeColumn)).toBe(right(code));
    await expect(left(eyeColumn)).toBeGreaterThan(right(table));
    scroller.scrollLeft = scroller.scrollWidth;
    await waitFor(() => expect(right(eye)).toBeLessThanOrEqual(right(table)));
    await expect(left(eyeColumn)).toBe(right(code));
    canvasElement.style.width = "";

    // Son nom n'est lu que par les lecteurs d'écran : rien ne s'affiche au survol.
    await userEvent.hover(eye);
    await new Promise(resolve => setTimeout(resolve, 400));
    await expect(screen.queryByText("1 hidden column(s)")).toBeNull();

    await hide("Code");
    await waitFor(() => expect(columnTitles(canvas)).toEqual(["Label"]));
    await userEvent.click(canvas.getByRole("button", { name: "2 hidden column(s)" }));
    const list = within(await screen.findByRole("dialog", { name: "Hidden columns" }));
    await userEvent.click(await untilClickable(await list.findByRole("button", { name: /^Code/ })));
    await waitFor(() => expect(columnTitles(canvas)).toEqual(["Label", "Code"]));
    await userEvent.click(list.getByRole("button", { name: "Show all" }));
    await waitFor(() => expect(columnTitles(canvas)).toEqual(["Label", "Code", "Model"]));
    await waitFor(() => expect(canvas.queryByRole("button", { name: /hidden column/ })).toBeNull());
  }
};

// L'utilisateur tire le bord droit d'une colonne, ou le déplace avec les flèches du clavier : elle seule change de largeur,
// les autres gardent la leur et se décalent. Celle des cases à cocher ne change pas. La story tient lieu de v-model.
export const ResizableColumns: Story = {
  args: {
    headers: [
      { text: "Label", value: "label", index: 0, hidden: false, sortable: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 160 },
      { text: "Model", value: "model", index: 2, hidden: false, sortable: true, filterable: true }
    ],
    filters: modelFilters,
    "onUpdate:columnWidths": fn(),
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const [selection, label, code, model] = shownColumnWidths(canvas);
    const handles = canvas.getAllByRole("separator");
    await expect(handles.map(handle => handle.getAttribute("aria-label"))).toEqual(["Resize Label", "Resize Code", "Resize Model"]);

    await dragColumn(userEvent, handles[0], 100);
    await expect(shownColumnWidths(canvas)).toEqual([selection, label + 100, code, model]);
    await expect(args["onUpdate:columnWidths"]).not.toHaveBeenCalled();
    await dropColumn(userEvent);
    await expect(args["onUpdate:columnWidths"]).toHaveBeenCalledTimes(1);
    await expect(Object.keys((args["onUpdate:columnWidths"] as ReturnType<typeof fn>).mock.lastCall?.[0] as object)).toEqual(["label", "code", "model"]);
    await expect(shownColumnWidths(canvas)).toEqual([selection, label + 100, code, model]);

    // Au plus étroit, le titre finit par « … » s'il est long, et les boutons restent entiers dans la colonne.
    await dragColumn(userEvent, handles[2], -2000);
    await dropColumn(userEvent);
    await expect(shownColumnWidths(canvas)).toEqual([selection, label + 100, code, 140]);
    const modelHeader = canvas.getAllByRole("columnheader")[3];
    await expect(canvas.getByRole("button", { name: "Options of Model" }).getBoundingClientRect().right).toBeLessThan(modelHeader.getBoundingClientRect().right);
    await expect(canvas.getByRole("button", { name: "Model" }).getBoundingClientRect().width).toBeGreaterThan(40);

    handles[2].focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowLeft}");
    await expect(shownColumnWidths(canvas)).toEqual([selection, label + 100, code, 150]);
    await expect(handles[2]).toHaveAttribute("aria-valuetext", "150px");

    // Changer une largeur ne trie pas la colonne.
    await expect(args["onUpdate:sortBy"]).not.toHaveBeenCalled();
  }
};

// Sans `inheritAttrs: false`, les args de la meta retomberaient sur la table de l'exemple et remplaceraient ses données.
export const CellSlot: Story = {
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
};

// Le parent ajoute ses contrôles à côté de la recherche (`toolbar`), ou au bout de la barre (`append-toolbar`). La recherche
// cède de la place pour que la barre tienne sur une ligne : 800 px, plus que l'écran des tests.
export const ToolbarSlots: Story = {
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h("div", { style: { width: "800px" } }, h(VirtualTableToolbarSlots))
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableToolbarSlotsSource } } },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 2");
    const boxOf = (element: HTMLElement) => element.getBoundingClientRect();
    const offlineOnly = canvas.getByRole("button", { name: "Offline only" });
    const exportButton = canvas.getByRole("button", { name: "Export" });
    const tiles = canvas.getByRole("button", { name: "Tiles" });

    await expect(boxOf(offlineOnly).left).toBeGreaterThan(boxOf(canvas.getByRole("textbox")).right);
    await expect(boxOf(exportButton).left).toBeGreaterThan(boxOf(offlineOnly).right);
    await expect(boxOf(tiles).left - boxOf(exportButton).right).toBeLessThan(20);
    await expect(boxOf(canvas.getByRole("table")).right - boxOf(canvas.getByRole("button", { name: "Table" })).right).toBeLessThan(10);
    // Une seule ligne : chaque contrôle est à la hauteur des autres.
    await expect(boxOf(exportButton).top).toBeLessThan(boxOf(offlineOnly).bottom);

    await userEvent.click(offlineOnly);
    await waitFor(() => expect(canvas.queryByText("Device 2")).toBeNull());
  }
};

// Une ligne a pour fond la teinte claire de sa couleur, et une ligne marquée un trait épais à gauche. Sans couleur, une ligne
// garde le fond de la table. Un séparateur de groupe n'est pas une ligne : la liste n'a pas à le reconnaître.
export const RowColors: Story = {
  args: {
    items: [0, 2, 4, 1, 3, 5].map(index => devices[index]),
    groupBy: { key: "model", order: "asc" },
    rowColor: fn((device: { model: string }) => device.model === "Pump" ? ColorEnum.Error : null),
    rowMarked: fn((device: { id: string }) => device.id === "0")
  },
  play: async ({ canvas, args }) => {
    await canvas.findByText("Device 1");
    const rowOf = (label: string) => canvas.getByText(label).closest<HTMLElement>("[role=row]")!;
    const colorOf = (label: string) => getComputedStyle(rowOf(label)).backgroundColor;
    const markerOf = (label: string) => getComputedStyle(rowOf(label), "::before");

    await expect(colorOf("Device 1")).not.toBe(colorOf("Device 2"));
    await expect(colorOf("Device 3")).toBe(colorOf("Device 1"));
    await expect(markerOf("Device 1").width).toBe("4px");
    await expect(markerOf("Device 1").backgroundColor).not.toBe(colorOf("Device 1"));
    await expect(markerOf("Device 3").content).toBe("none");

    for (const rowFunction of [args.rowColor, args.rowMarked]) {
      const ids = (rowFunction as ReturnType<typeof fn>).mock.calls.map(([device]) => device.id);
      await expect(ids.every(id => devices.some(device => device.id === id))).toBe(true);
    }
  }
};

// Chaque action de l'utilisateur lève son événement, une fois. La table n'affiche que les lignes que la liste lui donne :
// ici, personne ne les remplace, et rien ne change (CA-19).
export const Events: Story = {
  args: {
    headers: criteriaHeaders,
    items: devices.slice(0, 100),
    filters: modelFilters,
    "onUpdate:search": fn(),
    "onUpdate:filters": fn(),
    "onUpdate:sortBy": fn(),
    "onUpdate:range": fn(),
    "onUpdate:modelValue": fn(),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const shownRows = () => canvas.getAllByRole("row").slice(1).map(row => row.textContent);
    const firstRow = await canvas.findByText("Device 1");
    const rows = shownRows();

    await userEvent.type(canvas.getByRole("textbox"), "7");
    await expect(args["onUpdate:search"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:search"]).toHaveBeenCalledWith("7");

    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Valve" })));
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: true }]
    });
    await userEvent.keyboard("{Escape}");

    // Croissant, décroissant, puis sans tri.
    const sortButton = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "asc" });
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null);
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(3);
    await expect(canvas.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort");

    await expect(shownRows()).toEqual(rows);

    // Le défilement, lui, lève un événement à chaque fois que les lignes affichées changent.
    verticalScroller(firstRow).scrollTop = 2000;
    await waitFor(() => expect(canvas.queryByText("Device 1")).toBeNull());
    await expect(args["onUpdate:range"]).not.toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));
    await expect(args["onUpdate:search"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);

    // « Tout sélectionner » : la table ne sélectionne rien elle-même, c'est la liste qui le fera.
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(3);
  }
};

// Le filtre d'une colonne propose les valeurs que la liste fournit (CA-20).
export const FilterValues: Story = {
  args: {
    headers: criteriaHeaders,
    filters: modelFilters
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    await waitFor(() => expect(screen.getByRole("menuitemcheckbox", { name: "Pump" })).toBeVisible());
    await expect(screen.getByRole("menuitemcheckbox", { name: "Valve" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "Select all" })).toBeVisible();
  }
};

// Un écran peut remplacer l'affichage des valeurs d'un filtre par le slot `filter.<colonne>` (CA-20).
export const FilterSlot: Story = {
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableFilterSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableFilterSlotSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    await waitFor(() => expect(screen.getByText("Pump, 100 devices")).toBeVisible());
    await expect(screen.getByText("Valve, 100 devices")).toBeVisible();
  }
};

// Les lignes du rendu, en-tête exclu.
const bodyRows = (canvas: { getAllByRole: (role: string) => HTMLElement[] }) => canvas.getAllByRole("row").slice(1);

// Cocher des lignes les ajoute à la sélection, les décocher les en retire. L'en-tête montre si toutes les lignes, ou
// certaines, sont cochées. La story tient lieu de v-model.
export const Selection: Story = {
  args: {
    items: devices.slice(0, 100),
    modelValue: [],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const header = checkboxOf(canvas.getAllByRole("columnheader")[0]);
    await expect(checkboxState(header)).toBe("unchecked");

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]);
    await userEvent.click(checkboxOf(bodyRows(canvas)[2]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0", "2"]);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[2]))).toBe("checked");
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[1]))).toBe("unchecked");
    await expect(checkboxState(checkboxOf(canvas.getAllByRole("columnheader")[0]))).toBe("indeterminate");

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(3);
  }
};

// Toutes les lignes cochées : l'en-tête l'est aussi, un message remplace les titres des colonnes, et la case vide la
// sélection.
export const AllSelected: Story = {
  args: {
    items: devices.slice(0, 3),
    modelValue: ["0", "1", "2"],
    "onUpdate:modelValue": fn(),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(checkboxState(checkboxOf(canvas.getAllByRole("columnheader")[0]))).toBe("checked");
    await expect(canvas.getByText("Warning: all elements are selected (3 elements)")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["", "Warning: all elements are selected (3 elements)", "", ""]);
    // Comme sur la maquette, les traits des colonnes suivantes et leurs poignées disparaissent avec leurs titres.
    const nextColumns = canvas.getAllByRole("columnheader").slice(2);
    await expect(nextColumns.map(header => getComputedStyle(header).borderLeftColor)).toEqual(nextColumns.map(() => "rgba(0, 0, 0, 0)"));
    await expect(canvas.queryAllByRole("separator")).toEqual([]);

    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith([]);
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
    await waitFor(() => expect(canvas.queryByText(/all elements are selected/)).toBeNull());
  }
};

// Une seule ligne à la fois : pas de « Tout sélectionner », et cocher une ligne remplace la sélection.
export const SingleSelect: Story = {
  args: {
    items: devices.slice(0, 100),
    singleSelect: true,
    modelValue: [],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]);
    await userEvent.click(checkboxOf(bodyRows(canvas)[1]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[0]))).toBe("unchecked");
  }
};

// « Tout sélectionner » jusqu'à 500 lignes (D18). Au-delà, la case ne fait rien, et une info-bulle dit pourquoi.
export const SelectAllLimit: Story = {
  args: {
    items: devices.slice(0, 501),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const header = checkboxOf(canvas.getAllByRole("columnheader")[0]);
    await userEvent.click(header);
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
    await userEvent.hover(header);
    await waitFor(() => expect(screen.getByText("Select all is limited to 500 elements")).toBeVisible());
  }
};

export const SelectAllAllowed: Story = {
  args: {
    items: devices.slice(0, 500),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
  }
};

// Pendant un chargement, la liste affichée n'est pas encore celle que « Tout sélectionner » sélectionnerait.
export const SelectAllWhileLoading: Story = {
  args: {
    items: devices.slice(0, 100),
    loading: true,
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
  }
};

// Un clic sur une ligne la signale à la liste ; un clic sur sa case la coche, sans plus.
export const RowClick: Story = {
  args: {
    items: devices.slice(0, 100),
    "onClick:row": fn(),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(await canvas.findByText("Device 3"));
    await expect(args["onClick:row"]).toHaveBeenCalledTimes(1);
    await expect(args["onClick:row"]).toHaveBeenCalledWith(devices[2]);

    await userEvent.click(checkboxOf(bodyRows(canvas)[3]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]);
    await expect(args["onClick:row"]).toHaveBeenCalledTimes(1);
  }
};

// Avec `itemTo`, un clic sur une ligne ouvre sa page, et Ctrl + clic l'ouvre dans un nouvel onglet. La navigation est
// interceptée : la page de la story reste en place.
export const ItemTo: Story = {
  args: {
    items: devices.slice(0, 100),
    itemTo: (device: { id: string }) => ({ name: "Home", query: { device: device.id } }),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const push = spyOn(router, "push").mockImplementation(async () => {});
    const open = spyOn(window, "open").mockImplementation(() => null);
    try {
      const row = await canvas.findByText("Device 3");
      await userEvent.click(row);
      await expect(push).toHaveBeenCalledWith({ name: "Home", query: { device: "2" } });

      await userEvent.keyboard("{Control>}");
      await userEvent.click(row);
      await userEvent.keyboard("{/Control}");
      await expect(open).toHaveBeenCalledWith("/?device=2", "_blank");
      await expect(push).toHaveBeenCalledTimes(1);
      await expect(args["onClick:row"]).not.toHaveBeenCalled();
    }
    finally {
      push.mockRestore();
      open.mockRestore();
    }
  }
};

// Sans sélection, pas de cases à cocher.
export const NotSelectable: Story = {
  args: {
    selectable: false
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Label", "Code", "Model"]);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
    // Sans cases, la première colonne est celle d'un champ : son texte commence à gauche, comme dans les autres.
    const cell = canvasElement.querySelector(".fs-virtual-grid__row")!.children[0];
    await expect(cell.firstElementChild!.getBoundingClientRect().left - cell.getBoundingClientRect().left).toBeLessThan(10);
  }
};

// En tableau, une colonne se filtre par l'entonnoir de son en-tête, qui porte le nombre de valeurs cochées : ni bouton
// « Filter » ni rappel sous la recherche (maquette « Filtres sur tableau »). Rien de coché, tout est affiché (D38). La
// story tient lieu de v-model : chaque changement revient à la table.
export const Filters: Story = {
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.queryByRole("button", { name: /^Filter( \d+)?$/ })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(menu.getByRole("button", { name: "Select all" })));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: true }]
    });
    // Tout coché, le lien efface les filtres.
    await userEvent.click(await untilClickable(menu.getByRole("button", { name: "Clear filters" })));
    await userEvent.click(await untilClickable(menu.getByRole("menuitemcheckbox", { name: "Pump" })));
    await userEvent.keyboard("{Escape}");

    await expect(canvas.getByRole("button", { name: "Filter Model" })).toHaveTextContent("1");
    await expect(canvas.queryByRole("button", { name: "Remove Pump" })).toBeNull();
  }
};

// Sans hauteur, la table défile avec la page. Cocher une valeur ne fait pas défiler la page quand la table est déjà en
// haut : le menu reste ouvert, pour cocher la suivante.
export const FiltersInPage: Story = {
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    height: null
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: "Pump" })));
    await new Promise(resolve => setTimeout(resolve, 500));
    await expect(screen.getByRole("dialog", { name: "Model" })).toBeVisible();
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: "Valve" })));
    await expect(menu.getByRole("menuitemcheckbox", { name: "Valve" })).toHaveAttribute("aria-checked", "true");
  }
};

// Une colonne en icône seule (`icon`) : l'icône et un chevron ouvrent le menu de la colonne, avec le sens de son tri
// et les valeurs de son filtre. Triée ou filtrée, elle porte un point bleu au-dessus de son icône. Choisir de nouveau le
// sens coché retire le tri.
export const IconColumns: Story = {
  args: {
    headers: criteriaHeaders.map(header => header.value === "model"
      ? { ...header, icon: "mdi-water-pump", align: "center", width: 80, sortable: true }
      : header),
    filters: modelFilters,
    "onUpdate:filters": fn(),
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const menuButton = canvas.getByRole("button", { name: "Model" });
    await expect(within(menuButton).queryByRole("status")).toBeNull();

    await userEvent.click(menuButton);
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemradio", { name: "From A to Z" })));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "model", order: "asc" });
    await expect(canvas.getAllByRole("columnheader")[3]).toHaveAttribute("aria-sort", "ascending");
    await expect(menu.getByRole("menuitemradio", { name: "From A to Z" })).toHaveAttribute("aria-checked", "true");
    await expect(within(menuButton).getByRole("status")).toBeVisible();

    await userEvent.click(menu.getByRole("menuitemcheckbox", { name: "Pump" }));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: false }]
    });

    await userEvent.click(menu.getByRole("menuitemradio", { name: "From A to Z" }));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null);
    await expect(canvas.getAllByRole("columnheader")[3]).not.toHaveAttribute("aria-sort");
    // Toujours filtrée : le point reste.
    await expect(within(menuButton).getByRole("status")).toBeVisible();
    await userEvent.click(menu.getByRole("menuitemcheckbox", { name: "Pump" }));
    await waitFor(() => expect(within(menuButton).queryByRole("status")).toBeNull());
  }
};

// Une colonne qui propose des centaines de valeurs : son menu n'en rend que ce qu'il montre, et les remplit dès qu'il
// s'ouvre, jusqu'en bas de sa liste ; les autres apparaissent au défilement.
const manyModels = Array.from({ length: 500 }, (_, index) => ({ value: `Model ${index + 1}`, text: `Model ${index + 1}`, checked: false }));

export const LongFilterList: Story = {
  args: {
    headers: criteriaHeaders,
    filters: { model: manyModels },
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    const menu = await screen.findByRole("dialog", { name: "Model" });
    await within(menu).findByRole("menuitemcheckbox", { name: "Model 1" });
    // Dès l'ouverture, sans attendre une mesure : la liste rend ce qui tient dans sa hauteur, même pendant l'animation
    // du menu, où sa place à l'écran n'est pas encore la bonne.
    const list = menu.querySelector(".fs-table-menu__options") as HTMLElement;
    const shownOptions = () => within(menu).queryAllByRole("menuitemcheckbox");
    // Une valeur occupe 44 px (36 de haut, 8 d'écart) : sans défilement, il en faut assez pour toute la hauteur.
    await expect(shownOptions().length).toBeGreaterThanOrEqual(Math.ceil(list.clientHeight / 44));
    await expect(shownOptions().length).toBeLessThan(30);

    verticalScroller(shownOptions()[0]).scrollTop = 100000;
    await userEvent.click(await untilClickable(await within(menu).findByRole("menuitemcheckbox", { name: "Model 500" })));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: manyModels.map(option => option.value === "Model 500" ? { ...option, checked: true } : option)
    });
  }
};

// Sur un écran bas, le menu d'une colonne ne dépasse pas : sa liste de valeurs rétrécit, et « Hide column » reste à portée.
export const LowScreen: Story = {
  args: {
    headers: criteriaHeaders.map(header => ({ ...header, sortable: true })),
    filters: { model: manyModels }
  },
  parameters: { viewport: { options: { low: { name: "Low screen", styles: { width: "1000px", height: "440px" } } } } },
  globals: { viewport: { value: "low" } },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Options of Model" }));
    const dialog = await screen.findByRole("dialog", { name: "Model" });
    const hide = await untilClickable(await within(dialog).findByRole("button", { name: "Hide column" }));
    await expect(window.innerHeight).toBe(440);
    await waitFor(() => expect(hide.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight));
    await expect(dialog.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await expect(within(dialog).getByRole("menuitemcheckbox", { name: "Model 1" })).toBeVisible();
  }
};

// En tuiles, sans en-tête, le bouton « Filter » ouvre les colonnes, puis leurs valeurs ; les valeurs cochées sont
// rappelées sous la recherche, où on peut les retirer.
export const TileFilters: Story = {
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    mode: "iterator",
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: /^Filter( \d+)?$/ }));
    // Une colonne est un FSCard, visible une image après le menu (sa transition) : on l'attend, comme les valeurs.
    await userEvent.click(await untilClickable(await within(await screen.findByRole("dialog", { name: "Filter the content" })).findByRole("button", { name: /^Model/ })));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Pump" })));
    // Le rappel suit tout de suite : le bouton est au-dessus, rien ne se décale sous la souris.
    await expect(await canvas.findByRole("button", { name: "Remove Pump" })).toBeVisible();
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Valve" })));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: true }]
    });
    await userEvent.keyboard("{Escape}");

    await userEvent.click(canvas.getByRole("button", { name: "Remove Pump" }));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: true }]
    });
    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: false }]
    });
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Clear filters" })).toBeNull());
  }
};

// Le bouton des tuiles et celui du tableau lèvent le mode choisi : c'est `FSVirtualTable` qui l'enregistre.
export const Display: Story = {
  args: {
    "onUpdate:mode": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Tiles" }));
    await expect(args["onUpdate:mode"]).toHaveBeenCalledWith("iterator");
  }
};

// Groupée, la table sépare les groupes : la liste a trié ses lignes par groupe (D19). En option, la case d'un
// séparateur sélectionne ses lignes, ou les retire de la sélection (D38). Le défilement compte les lignes de la liste,
// pas les séparateurs.
export const Groups: Story = {
  args: {
    items: [...devices.filter(device => device.model === "Pump"), ...devices.filter(device => device.model === "Valve")],
    groupBy: { key: "model", order: "asc" },
    selectableGroups: true,
    modelValue: [],
    "onUpdate:modelValue": fn(),
    "onUpdate:range": fn(),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const firstCells = () => bodyRows(canvas).map(row => (row.querySelectorAll("[role=cell]")[1] ?? row).textContent?.trim());
    await canvas.findByText("Device 1");
    await expect(firstCells().slice(0, 3)).toEqual(["Pump", "Device 1", "Device 3"]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1003");
    await expect(args["onUpdate:range"]).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));
    // Le séparateur fait 48 px, une ligne 40 (maquette) : la grille place chaque ligne selon sa hauteur.
    await expect(bodyRows(canvas)[0].getBoundingClientRect().height).toBe(48);
    await expect(bodyRows(canvas)[1].getBoundingClientRect().height).toBe(40);
    await expect(bodyRows(canvas)[1].getBoundingClientRect().top - bodyRows(canvas)[0].getBoundingClientRect().top).toBe(48);

    await userEvent.click(bodyRows(canvas)[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect((args["onUpdate:modelValue"] as ReturnType<typeof fn>).mock.lastCall?.[0]).toHaveLength(500);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[0]))).toBe("checked");
    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([]);

    // Des colonnes rétrécies ne remplissent plus la table : la bande du séparateur, si.
    await dragColumn(userEvent, canvas.getByRole("separator", { name: "Resize Label" }), -200);
    await dropColumn(userEvent);
    await expect(bodyRows(canvas)[0].firstElementChild?.getBoundingClientRect().width).toBe(bodyRows(canvas)[0].getBoundingClientRect().width);
  }
};

// Sans l'option, comme sur la maquette, le séparateur n'a pas de case.
export const GroupsWithoutSelection: Story = {
  args: {
    items: devices.slice(0, 10),
    groupBy: { key: "model", order: "asc" }
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Device 1");
    await expect(bodyRows(canvas)[0].querySelector(".fs-checkbox")).toBeNull();
    await expect(checkboxOf(bodyRows(canvas)[1])).toBeVisible();
  }
};

// Les tuiles reprennent les colonnes, sauf celles de `sneakyHeaders`, et se cochent comme les lignes. Seules les tuiles
// visibles sont rendues. Elles n'ont pas d'en-tête : le bouton « Trier » choisit la colonne et le sens.
export const Tiles: Story = {
  args: {
    headers: criteriaHeaders,
    mode: "iterator",
    sneakyHeaders: ["code"],
    sortBy: { key: "label", order: "asc" },
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(canvas.queryByText("D-1")).toBeNull();
    await expect(canvas.queryByText("Device 1000")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Sort" }));
    await expect(await screen.findByRole("menuitemradio", { name: "Label" })).toHaveAttribute("aria-checked", "true");
    await userEvent.click(await untilClickable(screen.getByRole("menuitemradio", { name: "From Z to A" })));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
  }
};

// Sans recherche (un widget de tableau de bord, un tiroir), la table n'a pas de barre d'outils : ni tri, ni filtre.
export const TilesWithoutSearch: Story = {
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    mode: "iterator",
    showSearch: false,
    disableTable: true
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByRole("textbox")).toBeNull();
    await expect(canvas.queryByRole("button")).toBeNull();
  }
};

// Sans colonne choisie, le sens ne trie rien : désactivé, il n'émet rien, jusqu'au choix d'une colonne. La story tient
// lieu de v-model : la colonne choisie revient à la table.
export const SortWithoutColumn: Story = {
  args: {
    headers: criteriaHeaders,
    mode: "iterator",
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Sort" }));
    const ascending = await screen.findByRole("menuitemradio", { name: "From A to Z" });
    await expect(ascending).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(await untilClickable(ascending));
    await expect(args["onUpdate:sortBy"]).not.toHaveBeenCalled();

    await userEvent.click(await untilClickable(screen.getByRole("menuitemradio", { name: "Label" })));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "asc" });
    await waitFor(() => expect(screen.getByRole("menuitemradio", { name: "From Z to A" })).toHaveAttribute("aria-disabled", "false"));
    await userEvent.click(screen.getByRole("menuitemradio", { name: "From Z to A" }));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(2);
  }
};
