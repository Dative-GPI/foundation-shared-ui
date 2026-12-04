import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTreeView from "@dative-gpi/foundation-shared-components/components/FSTreeView.vue";

import TreeViewVariations from "./examples/TreeViewVariations.vue";
import TreeViewVariationsSource from "./examples/TreeViewVariations.vue?raw";

const meta = {
  title: 'Shared/Components/TreeView',
  component: FSTreeView,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSTreeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  }
};

export const Variations: Story = {
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}