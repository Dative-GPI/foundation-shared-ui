import { defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import { untilClickable, verticalScroller } from "@/utils/visibility";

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
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(3);
  }
};

// Une ligne `null` n'est pas encore reçue : elle a déjà sa place, et les autres restent à la leur.
export const RowsNotReceived: Story = {
  args: {
    items: devices.map((device, index) => index > 1 && index < 6 ? null : device)
  },
  play: async ({ canvas }) => {
    const row = (await canvas.findByText("Device 7")).closest("[role=row]");
    await expect(row).toHaveAttribute("aria-rowindex", "8");
    await expect(canvas.getAllByRole("row", { busy: true })).toHaveLength(4);
    // Un lecteur d'écran n'annonce pas une alerte de chargement par ligne.
    await expect(canvas.queryAllByRole("alert")).toEqual([]);
  }
};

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
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Model", "Label"]);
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
// ici, personne ne les remplace, et rien ne change (CA-19). « Tout sélectionner » viendra avec la sélection (T4).
export const Events: Story = {
  args: {
    headers: criteriaHeaders,
    items: devices.slice(0, 100),
    filters: modelFilters,
    "onUpdate:search": fn(),
    "onUpdate:filters": fn(),
    "onUpdate:sortBy": fn(),
    "onUpdate:range": fn()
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
    await expect(canvas.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
    await expect(canvas.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null);
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(3);
    await expect(canvas.getAllByRole("columnheader")[0]).not.toHaveAttribute("aria-sort");

    await expect(shownRows()).toEqual(rows);

    // Le défilement, lui, lève un événement à chaque fois que les lignes affichées changent.
    verticalScroller(firstRow).scrollTop = 2000;
    await waitFor(() => expect(canvas.queryByText("Device 1")).toBeNull());
    await expect(args["onUpdate:range"]).not.toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));
    await expect(args["onUpdate:search"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
  }
};

// Le filtre d'une colonne propose les valeurs que la liste fournit (CA-20).
export const FilterValues: Story = {
  args: {
    headers: criteriaHeaders,
    filters: modelFilters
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
