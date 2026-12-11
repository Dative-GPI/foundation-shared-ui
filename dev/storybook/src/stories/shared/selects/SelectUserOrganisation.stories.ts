import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSelectField from "@dative-gpi/foundation-shared-components/components/fields/FSSelectField.vue";

import SelectUserOrganisationVariations from "./examples/SelectUserOrganisationVariations.vue";
import SelectUserOrganisationVariationsSource from "./examples/SelectUserOrganisationVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Selects/SelectUserOrganisation',
  component: FSSelectField,
  args: {
    items: []
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSSelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variations: Story = {
  render: () => h(SelectUserOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectUserOrganisationVariationsSource } } }
}