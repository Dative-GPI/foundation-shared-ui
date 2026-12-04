import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import { VMenu } from 'vuetify/components';
import FSMenu from '@dative-gpi/foundation-shared-components/components/FSMenu.vue';
import FSInformationsMenu from '@dative-gpi/foundation-shared-components/components/FSInformationsMenu.vue';

import InformationsMenuInCardInformationsMenu from "./examples/InformationsMenuInCardInformationsMenu.vue";
import InformationsMenuInCardInformationsMenuSource from "./examples/InformationsMenuInCardInformationsMenu.vue?raw";

const meta: Meta<typeof FSInformationsMenu> = {
  title: 'Shared/Components/Menu/InformationsMenu',
  component: FSInformationsMenu,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSMenu, VMenu], FSInformationsMenu),
    ...addComponentEmits(FSInformationsMenu),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSInformationsMenu },
    setup() {
      return { args };
    },
    template: `
    <FSInformationsMenu
      v-bind="args"
    />`
  }),
  args: {
    content: "I am an helpful text content. Allowed through 4 lines.",
  },
};

export const InCardInformationsMenu: Story = {
  render: () => h(InformationsMenuInCardInformationsMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: InformationsMenuInCardInformationsMenuSource } } }
};
