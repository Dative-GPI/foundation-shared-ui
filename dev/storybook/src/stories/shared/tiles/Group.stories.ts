import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addSubcomponentsArgTypes } from '@/utils/properties';

import FSTile from '@dative-gpi/foundation-shared-components/components/tiles/FSTile.vue';
import FSGroupTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSGroupTileUI.vue";

import GroupDefault from "./examples/GroupDefault.vue";
import GroupDefaultSource from "./examples/GroupDefault.vue?raw";
import GroupImageless from "./examples/GroupImageless.vue";
import GroupImagelessSource from "./examples/GroupImageless.vue?raw";

const meta = {
  title: 'Shared/Components/Tiles/Group',
  component: FSGroupTileUI,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSTile], FSGroupTileUI)
  },
} satisfies Meta<typeof FSGroupTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    label: "Group",
    code: "GRP-001",
    icon: "mdi-folder-outline"
  }
};

export const Default: Story = {
  render: () => h(GroupDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupDefaultSource } } }
}

export const Imageless: Story = {
  render: () => h(GroupImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupImagelessSource } } }
}