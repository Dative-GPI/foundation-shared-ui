import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";

import TextsAllFonts from "./examples/TextsAllFonts.vue";
import TextsAllFontsSource from "./examples/TextsAllFonts.vue?raw";
import TextsVTextDirective from "./examples/TextsVTextDirective.vue";
import TextsVTextDirectiveSource from "./examples/TextsVTextDirective.vue?raw";

const meta = {
  title: 'Shared/Components/Global/Texts',
  component: FSSpan,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSSpan>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "The quick brown fox jumps over the lazy dog",
    font: "text-h1"
  }
};

export const AllFonts: Story = {
  render: () => h(TextsAllFonts),
  parameters: { controls: { disable: true }, docs: { source: { code: TextsAllFontsSource } } }
}

export const VTextDirective: Story = {
  render: () => h(TextsVTextDirective),
  parameters: { controls: { disable: true }, docs: { source: { code: TextsVTextDirectiveSource } } }
}