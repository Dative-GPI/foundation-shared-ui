import { defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, waitFor } from "storybook/test";

import FSVirtualTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSVirtualTableUI.vue";

import VirtualTableCellSlot from "./examples/VirtualTableCellSlot.vue";
import VirtualTableCellSlotSource from "./examples/VirtualTableCellSlot.vue?raw";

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
