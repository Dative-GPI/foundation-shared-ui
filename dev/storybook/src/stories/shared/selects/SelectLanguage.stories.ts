import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSelectField from "@dative-gpi/foundation-shared-components/components/fields/FSSelectField.vue";

import SelectLanguageVariations from "./examples/SelectLanguageVariations.vue";
import SelectLanguageVariationsSource from "./examples/SelectLanguageVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Selects/SelectLanguage',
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
  render: () => h(SelectLanguageVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectLanguageVariationsSource } } }
}