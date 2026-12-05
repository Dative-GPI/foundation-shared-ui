import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import { AggregationType } from "@dative-gpi/foundation-shared-domain/enums";

import FSAggregationSelector from "@dative-gpi/foundation-shared-components/components/selects/chartSelectors/FSAggregationSelector.vue";

import { captureVueWarnings } from "../../utils/vueWarnings";

import AggregationSelectorVariations from "./examples/AggregationSelectorVariations.vue";
import AggregationSelectorVariationsSource from "./examples/AggregationSelectorVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Selects/AggregationSelector',
  component: FSAggregationSelector,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSAggregationSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};

export const Variations: Story = {
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}

// Une agrégation est un nombre (`AggregationType`) : le champ l'affiche sans avertissement de Vue.
let selectedWarnings: ReturnType<typeof captureVueWarnings>;
export const Selected: Story = {
  args: {
    modelValue: AggregationType.Sum
  },
  beforeEach: () => {
    selectedWarnings = captureVueWarnings();
    return selectedWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Sum")).toBeVisible();
    await expect(selectedWarnings.messages()).toEqual([]);
  }
};
