import { type Component, defineComponent, h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { addSubcomponentsArgTypes } from "@/utils/properties";
import { isInVisibleArea } from "@/utils/visibility";

import FSVirtualRow from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualRow.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";

import VirtualRowFill from "./examples/VirtualRowFill.vue";
import VirtualRowFillSource from "./examples/VirtualRowFill.vue?raw";
import VirtualRowInEntityView from "./examples/VirtualRowInEntityView.vue";
import VirtualRowInEntityViewSource from "./examples/VirtualRowInEntityView.vue?raw";
import VirtualRowInFadeOut from "./examples/VirtualRowInFadeOut.vue";
import VirtualRowInFadeOutSource from "./examples/VirtualRowInFadeOut.vue?raw";
import VirtualRowScrollToIndex from "./examples/VirtualRowScrollToIndex.vue";
import VirtualRowScrollToIndexSource from "./examples/VirtualRowScrollToIndex.vue?raw";
import VirtualRowNested from "./examples/VirtualRowNested.vue";
import VirtualRowNestedSource from "./examples/VirtualRowNested.vue?raw";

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
  title: "Shared/Components/Virtuals/VirtualRow",
  component: FSVirtualRow,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSRow], FSVirtualRow)
  },
  args: {
    items,
    itemWidth: 150,
    gap: 10,
    width: 600,
    height: 300
  }
} satisfies Meta<typeof FSVirtualRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 0")).toBeVisible();
    await expect(canvas.queryByText("Item 499")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-row .fs-fade-out") as HTMLElement;
    scroller.scrollLeft = scroller.scrollWidth;

    await waitFor(() => expect(canvas.getByText("Item 499")).toBeVisible());
    await expect(canvas.queryByText("Item 0")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualRow, FSCard, FSIcon, FSRow, FSText },
    setup() {
      return { args };
    },
    template: `
      <FSVirtualRow v-bind="args">
        <template #item="{ item, width }">
          <FSCard :width="width" height="100%" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualRow>
    `
  })
};

export const Fill: Story = {
  render: renderExample(VirtualRowFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowFillSource } } }
};

export const InEntityView: Story = {
  render: renderExample(VirtualRowInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowInEntityViewSource } } }
};

export const InFadeOut: Story = {
  render: renderExample(VirtualRowInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowInFadeOutSource } } }
};

export const Nested: Story = {
  render: renderExample(VirtualRowNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowNestedSource } } }
};

export const ScrollToIndex: Story = {
  render: renderExample(VirtualRowScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowScrollToIndexSource } } },
  // La liste défile horizontalement jusqu'à l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-row .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 400")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 400" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 400"), scrollingArea)).toBe(true));
  }
};
