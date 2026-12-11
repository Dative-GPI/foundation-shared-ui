import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAutocompleteLanguage from "@dative-gpi/foundation-shared-components/components/autocompletes/FSAutocompleteLanguage.vue";

import AutocompleteLanguageVariations from "./examples/AutocompleteLanguageVariations.vue";
import AutocompleteLanguageVariationsSource from "./examples/AutocompleteLanguageVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Autocompletes/AutocompleteLanguage',
  component: FSAutocompleteLanguage,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSAutocompleteLanguage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Language"
  }
};

export const Variations: Story = {
  render: () => h(AutocompleteLanguageVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteLanguageVariationsSource } } }
}