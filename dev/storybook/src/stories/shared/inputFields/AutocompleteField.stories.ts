import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAutocompleteField from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteField.vue";

import AutocompleteFieldVariations from "./examples/AutocompleteFieldVariations.vue";
import AutocompleteFieldVariationsSource from "./examples/AutocompleteFieldVariations.vue?raw";
import AutocompleteFieldRules from "./examples/AutocompleteFieldRules.vue";
import AutocompleteFieldRulesSource from "./examples/AutocompleteFieldRules.vue?raw";

const international = ["Alpha", "Beta", "Charly", "Delta", "Echo", "Foxtrot", "Golf", "Hotel", "India", "Juliett", "Kilo", "Lima", "Mike", "November", "Oscar", "Papa", "Quebec", "Romeo", "Sierra", "Tango", "Uniform", "Victor", "Whiskey", "X-ray", "Yankee", "Zulu"];

const meta = {
  title: 'Shared/Components/Input fields/AutocompleteField',
  component: FSAutocompleteField,
  args: {
    items: [
      { id: "1", label: "Option 1" },
      { id: "2", label: "Option 2" },
      { id: "3", label: "Option 3" }
    ]
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSAutocompleteField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Autocomplete"
  }
};

export const Variations: Story = {
  render: () => h(AutocompleteFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(AutocompleteFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldRulesSource } } }
}