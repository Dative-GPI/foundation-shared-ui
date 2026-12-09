import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAutocompleteTimeZone from "@dative-gpi/foundation-shared-components/components/autocompletes/FSAutocompleteTimeZone.vue";

import AutocompleteTimeZoneVariations from "./examples/AutocompleteTimeZoneVariations.vue";
import AutocompleteTimeZoneVariationsSource from "./examples/AutocompleteTimeZoneVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Autocompletes/AutocompleteTimeZone',
  component: FSAutocompleteTimeZone,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSAutocompleteTimeZone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "TimeZone"
  }
};

export const Variations: Story = {
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}