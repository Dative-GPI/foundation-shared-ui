import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTagField from "@dative-gpi/foundation-shared-components/components/fields/FSTagField.vue";

import TagFieldVariations from "./examples/TagFieldVariations.vue";
import TagFieldVariationsSource from "./examples/TagFieldVariations.vue?raw";
import TagFieldRules from "./examples/TagFieldRules.vue";
import TagFieldRulesSource from "./examples/TagFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TagField',
  component: FSTagField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTagField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Tags"
  }
};

export const Variations: Story = {
  render: () => h(TagFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TagFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TagFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TagFieldRulesSource } } }
}