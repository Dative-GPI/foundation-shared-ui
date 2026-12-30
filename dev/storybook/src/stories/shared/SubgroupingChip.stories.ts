import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";

import { SUBGROUPINGS } from "@/mocks/subgroupings.mock";

import FSSubgroupingChip from "@dative-gpi/foundation-shared-components/components/FSSubgroupingChip.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";

import { subgroupingChipParts } from "../utils/subgroupingChips";

import SubgroupingChipNarrow from "./examples/SubgroupingChipNarrow.vue";
import SubgroupingChipNarrowSource from "./examples/SubgroupingChipNarrow.vue?raw";

const meta = {
  title: "Shared/Components/SubgroupingChip",
  component: FSSubgroupingChip,
  subcomponents: { FSChip },
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSChip], FSSubgroupingChip),
    ...addComponentEmits(FSSubgroupingChip)
  },
} satisfies Meta<typeof FSSubgroupingChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    groupingIcon: SUBGROUPINGS[1].groupingIcon,
    groupingLabel: SUBGROUPINGS[1].groupingLabel,
    groupingColor: SUBGROUPINGS[1].groupingColor,
    icon: SUBGROUPINGS[1].icon,
    label: SUBGROUPINGS[1].label
  },
  render: (args) => ({
    components: { FSSubgroupingChip },
    setup() {
      return { args }
    },
    template: `
    <div style="display: flex; gap: 10px;">
      <FSSubgroupingChip
        v-bind="args"
      />
    </div>
    `
  })
}

// Quand la place manque, la chip rétrécit : ses icônes restent entières, sans se chevaucher, et le libellé le plus long se
// coupe d'abord (« … »). Le survol donne les deux libellés en entier. En plus de la bordure, elle a 8 px de marge du côté de
// l'icône et 16 du côté du texte.
export const Narrow: Story = {
  args: Default.args,
  render: () => h(SubgroupingChipNarrow),
  parameters: { controls: { disable: true }, docs: { source: { code: SubgroupingChipNarrowSource } } },
  play: async ({ canvas }) => {
    const chips = canvas.getAllByTitle("Usage énergétique - Neige");
    for (const chip of chips) {
      await expect(chip.getBoundingClientRect().width).toBeLessThanOrEqual(chip.parentElement!.getBoundingClientRect().width);
      await expect(subgroupingChipParts(chip)).toMatchObject({ overlap: false, iconWidths: [18, 18], margins: [9, 17] });
    }
    const wholeLabels = chips.map(chip => subgroupingChipParts(chip).wholeLabels);
    await expect(wholeLabels.slice(0, 2)).toEqual([["Usage énergétique", "Neige"], ["Neige"]]);
  }
};
