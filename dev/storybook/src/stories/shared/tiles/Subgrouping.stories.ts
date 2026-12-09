import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';
import { SUBGROUPINGS } from '@/mocks/subgroupings.mock';

import FSTile from '@dative-gpi/foundation-shared-components/components/tiles/FSTile.vue';
import FSSimpleTileUI from '@dative-gpi/foundation-shared-components/components/tiles/FSSimpleTileUI.vue';
import FSSubgroupingTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSSubgroupingTileUI.vue";
import FSLoadTile from '@dative-gpi/foundation-shared-components/components/tiles/FSLoadTile.vue';

import SubgroupingVariations from "./examples/SubgroupingVariations.vue";
import SubgroupingVariationsSource from "./examples/SubgroupingVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Tiles/Subgrouping',
  component: FSSubgroupingTileUI,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSTile, FSSimpleTileUI], FSSubgroupingTileUI),
    ...addComponentEmits(FSSubgroupingTileUI),
  },
} satisfies Meta<typeof FSSubgroupingTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: SUBGROUPINGS[1].label,
    code: SUBGROUPINGS[1].code,
    icon: SUBGROUPINGS[1].icon,
    groupingLabel: SUBGROUPINGS[1].groupingLabel,
    groupingIcon: SUBGROUPINGS[1].groupingIcon,
    groupingColor: SUBGROUPINGS[1].groupingColor,
    deviceOrganisationsCount: SUBGROUPINGS[1].deviceOrganisationsCount,
  },
  render: (args) => ({
    components: { FSSubgroupingTileUI, FSLoadTile },
    setup() {
      return { args };
    },
    template: `
    <FSSubgroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `
  })
}

export const Variations: Story = {
  render: () => h(SubgroupingVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SubgroupingVariationsSource } } }
}
