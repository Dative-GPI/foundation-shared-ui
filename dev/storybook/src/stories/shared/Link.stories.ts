import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSLink from "@dative-gpi/foundation-shared-components/components/FSLink.vue";

import LinkVariations from "./examples/LinkVariations.vue";
import LinkVariationsSource from "./examples/LinkVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Link',
  component: FSLink,
  tags: ['autodocs'],
  argTypes: {
  }
} satisfies Meta<typeof FSLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
};

export const Variations: Story = {
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
};