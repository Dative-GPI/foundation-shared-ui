import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAggregationSelector from "@dative-gpi/foundation-shared-components/components/selects/chartSelectors/FSAggregationSelector.vue";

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