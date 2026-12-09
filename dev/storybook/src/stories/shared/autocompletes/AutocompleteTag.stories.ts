import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAutocompleteTag from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteTag.vue";

import AutocompleteTagVariations from "./examples/AutocompleteTagVariations.vue";
import AutocompleteTagVariationsSource from "./examples/AutocompleteTagVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/AutocompleteTag',
  component: FSAutocompleteTag,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSAutocompleteTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Tags"
  }
};

export const Variations: Story = {
  render: () => h(AutocompleteTagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTagVariationsSource } } }
}