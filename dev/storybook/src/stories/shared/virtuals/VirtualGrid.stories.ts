import { type Component, defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { addSubcomponentsArgTypes } from "@/utils/properties";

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
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInEntityViewSource } } }
};

export const InFadeOut: Story = {
  render: renderExample(VirtualGridInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInFadeOutSource } } }
};
