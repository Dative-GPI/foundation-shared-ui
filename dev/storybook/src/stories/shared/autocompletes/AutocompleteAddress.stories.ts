import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAutocompleteAddress from "@dative-gpi/foundation-shared-components/components/autocompletes/FSAutoCompleteAddress.vue";

import AutocompleteAddressDefault from "./examples/AutocompleteAddressDefault.vue";
import AutocompleteAddressDefaultSource from "./examples/AutocompleteAddressDefault.vue?raw";
import AutocompleteAddressVariationEmpty from "./examples/AutocompleteAddressVariationEmpty.vue";
import AutocompleteAddressVariationEmptySource from "./examples/AutocompleteAddressVariationEmpty.vue?raw";
import AutocompleteAddressReverseSearch from "./examples/AutocompleteAddressReverseSearch.vue";
import AutocompleteAddressReverseSearchSource from "./examples/AutocompleteAddressReverseSearch.vue?raw";

const meta = {
  title: 'Shared/Components/Autocompletes/AutocompleteAddress',
  component: FSAutocompleteAddress,
  tags: ['autodocs'],
  argTypes: {
    "onUpdate:modelValue": { action: "update:modelValue" }
  },
} satisfies Meta<typeof FSAutocompleteAddress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    label: "Address"
  }
};

export const Default: Story = {
  render: () => h(AutocompleteAddressDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteAddressDefaultSource } } }
}

export const VariationEmpty: Story = {
  render: () => h(AutocompleteAddressVariationEmpty),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteAddressVariationEmptySource } } }
}

export const ReverseSearch: Story = {
  render: () => h(AutocompleteAddressReverseSearch),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteAddressReverseSearchSource } } }
}