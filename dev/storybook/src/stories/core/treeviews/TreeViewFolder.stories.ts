import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTreeViewFolder from "@dative-gpi/foundation-core-components/components/treeviews/FSTreeViewFolder.vue";

import TreeViewFolderVariations from "./examples/TreeViewFolderVariations.vue";
import TreeViewFolderVariationsSource from "./examples/TreeViewFolderVariations.vue?raw";

const meta = {
  title: 'Core/Components/TreeViews/TreeViewFolder',
  component: FSTreeViewFolder,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTreeViewFolder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Folder"
  }
};

export const Variations: Story = {
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}