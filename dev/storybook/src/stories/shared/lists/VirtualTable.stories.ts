import { defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, screen, spyOn, waitFor } from "storybook/test";

import router from "@/plugins/router";
import { untilClickable, verticalScroller } from "@/utils/visibility";

import { checkboxOf, checkboxState } from "../../utils/selection";

import FSVirtualTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSVirtualTableUI.vue";

import VirtualTableCellSlot from "./examples/VirtualTableCellSlot.vue";
import VirtualTableCellSlotSource from "./examples/VirtualTableCellSlot.vue?raw";
import VirtualTableFilterSlot from "./examples/VirtualTableFilterSlot.vue";
import VirtualTableFilterSlotSource from "./examples/VirtualTableFilterSlot.vue?raw";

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
  model: [{ value: "Pump", text: "Pump", hidden: false }, { value: "Valve", text: "Valve", hidden: false }]
};

// En construction : aucune liste ne l'utilise encore. `!manifest` la garde hors de la doc servie aux agents, qui la
// proposeraient à la place de FSDataTableUI.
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
    await expect(canvas.getAllByRole("row", { busy: true })).toHaveLength(4);
    // Un lecteur d'écran n'annonce pas une alerte de chargement par ligne.
    await expect(canvas.queryAllByRole("alert")).toEqual([]);
    // Une ligne pas encore reçue n'a rien à signaler.
    await userEvent.click(canvas.getAllByRole("row", { busy: true })[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();
  }
};

// Les colonnes s'affichent selon leur `index`, sans celles qui sont masquées, après celle des cases à cocher.
export const HiddenAndMovedColumns: Story = {
  args: {
    headers: [
      { text: "Label", value: "label", index: 1, hidden: false },
      { text: "Code", value: "code", index: 2, hidden: true },
      { text: "Model", value: "model", index: 0, hidden: false }
    ]
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["", "Model", "Label"]);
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

// Chaque action de l'utilisateur lève son événement, une fois. La table n'affiche que les lignes que la liste lui donne :
// ici, personne ne les remplace, et rien ne change (CA-19).
export const Events: Story = {
  args: {
    headers: criteriaHeaders,
    items: devices.slice(0, 100),
    filters: modelFilters,
    showFilters: true,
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

    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Valve" })));
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledWith({
      model: [{ value: "Pump", text: "Pump", hidden: true }, { value: "Valve", text: "Valve", hidden: false }]
    });
    await userEvent.keyboard("{Escape}");
    await expect(await canvas.findByRole("button", { name: "Model: 1 visible" })).toBeVisible();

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
    filters: modelFilters,
    showFilters: true
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Pump" })).toBeVisible());
    await expect(screen.getByRole("button", { name: "Valve" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "All values" })).toBeVisible();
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
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await waitFor(() => expect(screen.getByText("Pump, 100 devices")).toBeVisible());
    await expect(screen.getByText("Valve, 100 devices")).toBeVisible();
  }
};

// Les lignes du rendu, en-tête exclu.
const bodyRows = (canvas: { getAllByRole: (role: string) => HTMLElement[] }) => canvas.getAllByRole("row").slice(1);

// Cocher des lignes les ajoute à la sélection, les décocher les en retire. L'en-tête montre si toutes les lignes, ou
// certaines, sont cochées, et la table dit combien d'éléments sont sélectionnés. La story tient lieu de v-model.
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
    await expect(canvas.getByText("2 element(s) selected")).toBeVisible();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]);
    await expect(canvas.getByText("1 element(s) selected")).toBeVisible();
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(3);
  }
};

// Toutes les lignes cochées : l'en-tête l'est aussi, la table prévient, et l'en-tête vide la sélection.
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
    await expect(canvas.getByText("All elements selected")).toBeVisible();

    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith([]);
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
    await waitFor(() => expect(canvas.queryByText("All elements selected")).toBeNull());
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
  }
};

// Les en-têtes, sans celui des cases à cocher.
const columnNames = (canvas: { getAllByRole: (role: string) => HTMLElement[] }) => canvas.getAllByRole("columnheader").slice(1).map(header => header.textContent?.trim());

// Le menu d'une colonne masque la colonne ou la déplace ; un bouton réaffiche les colonnes masquées, un autre la ligne
// des filtres, un troisième passe aux tuiles. La table lève chaque changement : c'est `FSVirtualTable` qui l'enregistre.
// Masquer une colonne filtrée remet son filtre à zéro.
export const ColumnsAndDisplay: Story = {
  args: {
    headers: [...criteriaHeaders, { text: "Status", value: "status", index: 3, hidden: true }],
    filters: { model: [{ value: "Pump", text: "Pump", hidden: true }, { value: "Valve", text: "Valve", hidden: false }] },
    "onUpdate:headers": fn(),
    "onUpdate:filters": fn(),
    "onUpdate:showFilters": fn(),
    "onUpdate:mode": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(columnNames(canvas)).toEqual(["Label", "Code", "Model"]);
    const optionsOf = (index: number) => canvas.getAllByRole("button", { name: "Options for this column" })[index];
    // Le bouton des filtres n'est là que pour une colonne affichée qui a un filtre : ici, « Model ».
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    await expect(args["onUpdate:showFilters"]).toHaveBeenCalledWith(true);

    await userEvent.click(optionsOf(0));
    await expect(screen.queryByRole("button", { name: "Move to the left" })).toBeNull();
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Move to the right" })));
    await expect(args["onUpdate:headers"]).toHaveBeenLastCalledWith([
      expect.objectContaining({ value: "code", index: 0 }),
      expect.objectContaining({ value: "label", index: 1 }),
      expect.objectContaining({ value: "model", index: 2 }),
      expect.objectContaining({ value: "status", index: 3, hidden: true })
    ]);
    await userEvent.keyboard("{Escape}");

    await userEvent.click(optionsOf(2));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Hide column" })));
    await expect(args["onUpdate:headers"]).toHaveBeenLastCalledWith(expect.arrayContaining([expect.objectContaining({ value: "model", hidden: true })]));
    await expect(args["onUpdate:filters"]).toHaveBeenCalledWith({
      model: [{ value: "Pump", text: "Pump", hidden: false }, { value: "Valve", text: "Valve", hidden: false }]
    });
    await userEvent.keyboard("{Escape}");

    // La story tient lieu de v-model : la colonne masquée s'ajoute à celle qui l'était déjà.
    await userEvent.click(canvas.getByRole("button", { name: "2 hidden column(s)" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Status" })));
    await expect(args["onUpdate:headers"]).toHaveBeenLastCalledWith(expect.arrayContaining([expect.objectContaining({ value: "status", hidden: false })]));
    await userEvent.keyboard("{Escape}");

    await userEvent.click(canvas.getByRole("button", { name: "Tiles" }));
    await expect(args["onUpdate:mode"]).toHaveBeenCalledWith("iterator");
    await expect(args["onUpdate:headers"]).toHaveBeenCalledTimes(3);
  }
};

// Groupée, la table sépare les groupes : la liste a trié ses lignes par groupe (D19). La case d'un séparateur
// sélectionne ses lignes, ou les retire de la sélection ; sans `selectableGroups`, il n'en a pas (CA-17, Q21). Le
// défilement compte les lignes de la liste, pas les séparateurs.
export const Groups: Story = {
  args: {
    items: [...devices.filter(device => device.model === "Pump"), ...devices.filter(device => device.model === "Valve")],
    groupBy: { key: "model", order: "asc" },
    modelValue: [],
    "onUpdate:modelValue": fn(),
    "onUpdate:range": fn(),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const firstCells = () => bodyRows(canvas).map(row => row.querySelectorAll("[role=cell]")[1]?.textContent?.trim());
    await canvas.findByText("Device 1");
    await expect(firstCells().slice(0, 3)).toEqual(["Pump", "Device 1", "Device 3"]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1003");
    await expect(args["onUpdate:range"]).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));

    await userEvent.click(bodyRows(canvas)[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect((args["onUpdate:modelValue"] as ReturnType<typeof fn>).mock.lastCall?.[0]).toHaveLength(500);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[0]))).toBe("checked");
    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([]);
  }
};

export const GroupsWithoutSelection: Story = {
  args: {
    items: devices.slice(0, 10),
    groupBy: { key: "model", order: "asc" },
    selectableGroups: false
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Device 1");
    await expect(bodyRows(canvas)[0].querySelector(".fs-checkbox")).toBeNull();
    await expect(checkboxOf(bodyRows(canvas)[1])).toBeVisible();
  }
};

// Les tuiles reprennent les colonnes, sauf celles de `sneakyHeaders`, et se cochent comme les lignes. Seules les tuiles
// visibles sont rendues.
export const Tiles: Story = {
  args: {
    mode: "iterator",
    sneakyHeaders: ["code"],
    modelValue: [],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(canvas.queryByText("D-1")).toBeNull();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getAllByText("Model").length).toBeGreaterThan(0);
  }
};

