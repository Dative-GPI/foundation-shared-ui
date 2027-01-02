import { type Component, defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { addSubcomponentsArgTypes } from "@/utils/properties";
import { isInVisibleArea, rendersDownToVisibleBottom } from "@/utils/visibility";

import FSVirtualCol from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualCol.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";

import VirtualColFill from "./examples/VirtualColFill.vue";
import VirtualColFillSource from "./examples/VirtualColFill.vue?raw";
import VirtualColInPage from "./examples/VirtualColInPage.vue";
import VirtualColInPageSource from "./examples/VirtualColInPage.vue?raw";
import VirtualColInEntityView from "./examples/VirtualColInEntityView.vue";
import VirtualColInEntityViewSource from "./examples/VirtualColInEntityView.vue?raw";
import VirtualColInFadeOut from "./examples/VirtualColInFadeOut.vue";
import VirtualColInFadeOutSource from "./examples/VirtualColInFadeOut.vue?raw";
import VirtualColScrollToIndex from "./examples/VirtualColScrollToIndex.vue";
import VirtualColScrollToIndexSource from "./examples/VirtualColScrollToIndex.vue?raw";
import VirtualColReactiveSize from "./examples/VirtualColReactiveSize.vue";
import VirtualColReactiveSizeSource from "./examples/VirtualColReactiveSize.vue?raw";
import VirtualColNested from "./examples/VirtualColNested.vue";
import VirtualColNestedSource from "./examples/VirtualColNested.vue?raw";
import VirtualColInScaledParent from "./examples/VirtualColInScaledParent.vue";
import VirtualColInScaledParentSource from "./examples/VirtualColInScaledParent.vue?raw";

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
  title: "Shared/Components/Virtuals/VirtualCol",
  component: FSVirtualCol,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSCol], FSVirtualCol)
  },
  args: {
    items,
    itemHeight: 60,
    gap: 10,
    height: 500
  }
} satisfies Meta<typeof FSVirtualCol>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 0")).toBeVisible();
    await expect(canvas.queryByText("Item 499")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-col .fs-fade-out") as HTMLElement;
    scroller.scrollTop = scroller.scrollHeight;

    await waitFor(() => expect(canvas.getByText("Item 499")).toBeVisible());
    await expect(canvas.queryByText("Item 0")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualCol, FSCard, FSIcon, FSRow, FSText },
    setup() {
      return { args };
    },
    template: `
      <FSVirtualCol v-bind="args">
        <template #item="{ item, height }">
          <FSCard :height="height" width="100%" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualCol>
    `
  })
};

export const Fill: Story = {
  render: renderExample(VirtualColFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColFillSource } } }
};

export const InPage: Story = {
  render: renderExample(VirtualColInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInPageSource } } }
};

export const InEntityView: Story = {
  render: renderExample(VirtualColInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInEntityViewSource } } },
  // Masquer les blocs au-dessus fait remonter la liste sans aucun scroll : elle doit rendre ce qui apparaît en bas.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector(".fs-virtual-col") as HTMLElement;
    const items = () => [...list.querySelectorAll(".fs-virtual-col__container > div:not(.fs-virtual-anchor)")];

    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));
  }
};

export const InFadeOut: Story = {
  render: renderExample(VirtualColInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInFadeOutSource } } }
};

export const Nested: Story = {
  render: renderExample(VirtualColNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColNestedSource } } }
};

export const ScrollToIndex: Story = {
  render: renderExample(VirtualColScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColScrollToIndexSource } } },
  // La liste est dans un FSFadeOut, lui-même dans la page : les deux défilent jusqu'à l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 1500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 1500" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 1500"), scrollingArea)).toBe(true));
  }
};

export const ReactiveSize: Story = {
  render: renderExample(VirtualColReactiveSize),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColReactiveSizeSource } } },
  // Un champ modifié sur place que lit itemHeight agrandit l'item, et décale ceux qui le suivent.
  play: async ({ canvas, userEvent }) => {
    const cardOf = (label: string) => canvas.getByText(label).closest(".fs-card") as HTMLElement;
    await expect(cardOf("Item 1").getBoundingClientRect().height).toBe(50);
    const nextTop = cardOf("Item 2").getBoundingClientRect().top;

    await userEvent.click(canvas.getByRole("button", { name: "Expand Item 1" }));

    await waitFor(() => expect(cardOf("Item 1").getBoundingClientRect().height).toBe(100));
    await expect(cardOf("Item 2").getBoundingClientRect().top).toBe(nextTop + 50);
  }
};

// Avec une hauteur, la liste rend ce qui tient dans sa propre boîte, même mesurée dans un parent réduit par un zoom (un
// menu pendant son animation d'ouverture) : 320 px de hauteur, 44 px par item, il en faut au moins 8.
export const InScaledParent: Story = {
  render: renderExample(VirtualColInScaledParent),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInScaledParentSource } } },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Item 1");
    await new Promise(resolve => setTimeout(resolve, 300));
    await expect(canvasElement.querySelectorAll(".fs-virtual-col__item").length).toBeGreaterThanOrEqual(8);
  }
};
