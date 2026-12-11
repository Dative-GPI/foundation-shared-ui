import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTag from "@dative-gpi/foundation-shared-components/components/FSTag.vue";

import TagVariations from "./examples/TagVariations.vue";
import TagVariationsSource from "./examples/TagVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Tag',
  component: FSTag,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Tag",
    color: "primary"
  }
};

export const Variations: Story = {
  render: () => h(TagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TagVariationsSource } } }
}