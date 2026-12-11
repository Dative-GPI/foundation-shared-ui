import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addComponentEmits } from '@/utils/properties';

import FSPagination from "@dative-gpi/foundation-shared-components/components/FSPagination.vue";

import PaginationVariations from "./examples/PaginationVariations.vue";
import PaginationVariationsSource from "./examples/PaginationVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Pagination',
  component: FSPagination,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSPagination),
  }
} satisfies Meta<typeof FSPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: "300px",
    pages: 10,
    modelValue: 1
  }
};

export const Variations: Story = {
  render: () => h(PaginationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PaginationVariationsSource } } }
};