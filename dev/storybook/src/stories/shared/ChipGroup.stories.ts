import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSChipGroup from "@dative-gpi/foundation-shared-components/components/FSChipGroup.vue";

import ChipGroupSlide from "./examples/ChipGroupSlide.vue";
import ChipGroupSlideSource from "./examples/ChipGroupSlide.vue?raw";
import ChipGroupWrap from "./examples/ChipGroupWrap.vue";
import ChipGroupWrapSource from "./examples/ChipGroupWrap.vue?raw";
import ChipGroupMenu from "./examples/ChipGroupMenu.vue";
import ChipGroupMenuSource from "./examples/ChipGroupMenu.vue?raw";

const meta = {
  title: 'Shared/Components/ChipGroup',
  component: FSChipGroup,
  tags: ['autodocs'],
} satisfies Meta<typeof FSChipGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: ["Primary", "Success", "Warning", "Error"]
  }
};

export const Slide: Story = {
  render: () => h(ChipGroupSlide),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupSlideSource } } }
}

export const Wrap: Story = {
  render: () => h(ChipGroupWrap),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupWrapSource } } }
}

export const Menu: Story = {
  render: () => h(ChipGroupMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupMenuSource } } }
}