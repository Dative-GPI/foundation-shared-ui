import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTreeViewGroup from "@dative-gpi/foundation-core-components/components/treeviews/FSTreeViewGroup.vue";

import TreeViewGroupVariations from "./examples/TreeViewGroupVariations.vue";
import TreeViewGroupVariationsSource from "./examples/TreeViewGroupVariations.vue?raw";

const meta = {
  title: 'Core/Components/TreeViews/TreeViewGroup',
  component: FSTreeViewGroup,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTreeViewGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Group"
  }
};

export const Variations: Story = {
  render: () => h(TreeViewGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewGroupVariationsSource } } }
}