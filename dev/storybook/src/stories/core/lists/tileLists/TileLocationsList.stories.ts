import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSTileList from '@dative-gpi/foundation-shared-components/components/lists/FSTileList.vue';
import FSTileLocationsList from "@dative-gpi/foundation-core-components/components/lists/locations/FSTileLocationsList.vue";

const meta: Meta<typeof FSTileLocationsList> = {
  title: 'Core/Components/Lists/Tile Lists/TileLocationsList',
  component: FSTileLocationsList,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSTileList], FSTileLocationsList),
    ...addComponentEmits(FSTileLocationsList),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSTileLocationsList },
    setup() {
      return { args };
    },
    template: `
      <FSTileLocationsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    modelValue: [],
    locationFilters: {}
  },
};
