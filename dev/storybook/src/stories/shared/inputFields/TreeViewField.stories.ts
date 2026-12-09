import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTreeViewField from "@dative-gpi/foundation-shared-components/components/fields/FSTreeViewField.vue";

import TreeViewFieldVariations from "./examples/TreeViewFieldVariations.vue";
import TreeViewFieldVariationsSource from "./examples/TreeViewFieldVariations.vue?raw";
import TreeViewFieldRules from "./examples/TreeViewFieldRules.vue";
import TreeViewFieldRulesSource from "./examples/TreeViewFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TreeViewField',
  component: FSTreeViewField,
  args: {
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  },
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSTreeViewField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Tree view"
  }
};

export const Variations: Story = {
  render: () => h(TreeViewFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TreeViewFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldRulesSource } } }
}