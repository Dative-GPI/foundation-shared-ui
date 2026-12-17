import { type Component, defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, waitFor } from "storybook/test";

import { addSubcomponentsArgTypes } from "@/utils/properties";
import { isInVisibleArea, rendersDownToVisibleBottom } from "@/utils/visibility";

import FSVirtualWrap from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualWrap.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";

import VirtualWrapFill from "./examples/VirtualWrapFill.vue";
import VirtualWrapFillSource from "./examples/VirtualWrapFill.vue?raw";
import VirtualWrapInPage from "./examples/VirtualWrapInPage.vue";
import VirtualWrapInPageSource from "./examples/VirtualWrapInPage.vue?raw";
import VirtualWrapInEntityView from "./examples/VirtualWrapInEntityView.vue";
import VirtualWrapInEntityViewSource from "./examples/VirtualWrapInEntityView.vue?raw";
import VirtualWrapInFadeOut from "./examples/VirtualWrapInFadeOut.vue";
import VirtualWrapInFadeOutSource from "./examples/VirtualWrapInFadeOut.vue?raw";
import VirtualWrapScrollToIndex from "./examples/VirtualWrapScrollToIndex.vue";
import VirtualWrapScrollToIndexSource from "./examples/VirtualWrapScrollToIndex.vue?raw";
import VirtualWrapNested from "./examples/VirtualWrapNested.vue";
import VirtualWrapNestedSource from "./examples/VirtualWrapNested.vue?raw";

const items = Array.from({ length: 500 }, (_, index) => ({
  id: index.toString(),
  label: `Item ${index}`
}));

// Les args de la meta (props requises du composant) sont passés à la story : sans `inheritAttrs: false`,
// ils retomberaient en attributs sur la racine de l'exemple.
const renderExample = (example: Component) => () => defineComponent({
  inheritAttrs: false,
  render: () => h(example)
});

const meta = {
  title: "Shared/Components/Virtuals/VirtualWrap",
  component: FSVirtualWrap,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSCol], FSVirtualWrap)
  },
  args: {
    items,
    gap: 10,
    itemWidth: 150,
    itemHeight: 90,
    height: 400
  }
} satisfies Meta<typeof FSVirtualWrap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 0")).toBeVisible();
    await expect(canvas.queryByText("Item 499")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-wrap .fs-fade-out") as HTMLElement;
    scroller.scrollTop = scroller.scrollHeight;

    await waitFor(() => expect(canvas.getByText("Item 499")).toBeVisible());
    await expect(canvas.queryByText("Item 0")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualWrap, FSCard, FSIcon, FSRow, FSText },
    setup() {
      return { args };
    },
    template: `
      <FSVirtualWrap v-bind="args">
        <template #item="{ item, width, height }">
          <FSCard :width="width" :height="height" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualWrap>
    `
  })
};

// Un item `null` n'est pas encore reçu (liste chargée par blocs) : il garde sa place et affiche le slot `placeholder`,
// et un clic n'y fait rien. Le wrap dit quels items il rend, pour que la liste charge ceux qui manquent.
export const ItemsNotReceived: Story = {
  args: {
    items: items.map((item, index) => index > 1 && index < 6 ? null : item),
    "onUpdate:range": fn(),
    "onClick:item": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await expect(await canvas.findByText("Item 6")).toBeVisible();
    await expect(canvas.getAllByText("Waiting")).toHaveLength(4);
    await expect(args["onUpdate:range"]).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));

    await userEvent.click(canvas.getAllByText("Waiting")[0]);
    await expect(args["onClick:item"]).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByText("Item 6"));
    await expect(args["onClick:item"]).toHaveBeenCalledTimes(1);
    await expect(args["onClick:item"]).toHaveBeenCalledWith(items[6], expect.any(MouseEvent));
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualWrap, FSText },
    setup() {
      return { args };
    },
    template: `
      <FSVirtualWrap v-bind="args">
        <template #item="{ item }">
          <FSText>{{ item.label }}</FSText>
        </template>
        <template #placeholder>
          <FSText>Waiting</FSText>
        </template>
      </FSVirtualWrap>
    `
  })
};

export const FewItems: Story = {
  args: {
    items: items.slice(0, 2)
  },
  render: Default.render
};

export const Fill: Story = {
  render: renderExample(VirtualWrapFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapFillSource } } }
};

export const InPage: Story = {
  render: renderExample(VirtualWrapInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInPageSource } } }
};

export const InEntityView: Story = {
  render: renderExample(VirtualWrapInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInEntityViewSource } } },
  // Masquer les blocs au-dessus fait remonter la liste sans aucun scroll : elle doit rendre ce qui apparaît en bas.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector(".fs-virtual-wrap") as HTMLElement;
    const items = () => [...list.querySelectorAll(".fs-virtual-wrap__container > div:not(.fs-virtual-anchor)")];

    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));
  }
};

export const InFadeOut: Story = {
  render: renderExample(VirtualWrapInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInFadeOutSource } } }
};

export const Nested: Story = {
  render: renderExample(VirtualWrapNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapNestedSource } } }
};

export const ScrollToIndex: Story = {
  render: renderExample(VirtualWrapScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapScrollToIndexSource } } },
  // La liste défile jusqu'à la rangée de l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-wrap .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 400")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 400" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 400"), scrollingArea)).toBe(true));
  }
};
