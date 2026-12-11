import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSelectField from "@dative-gpi/foundation-shared-components/components/fields/FSSelectField.vue";

import SelectRoleVariations from "./examples/SelectRoleVariations.vue";
import SelectRoleVariationsSource from "./examples/SelectRoleVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Selects/SelectRole',
  component: FSSelectField,
  args: {
    items: []
  },
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSSelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variations: Story = {
  render: () => h(SelectRoleVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectRoleVariationsSource } } }
}