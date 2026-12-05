import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import FSLink from "@dative-gpi/foundation-shared-components/components/FSLink.vue";

import { captureVueWarnings } from "../utils/vueWarnings";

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

// `to` prend tout ce que prend `<RouterLink :to>`, un chemin en chaîne compris, sans avertissement de Vue.
let pathWarnings: ReturnType<typeof captureVueWarnings>;
export const ToPath: Story = {
  args: {
    label: "Home",
    to: "/"
  },
  beforeEach: () => {
    pathWarnings = captureVueWarnings();
    return pathWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("link", { name: "Home" })).toHaveAttribute("href");
    await expect(pathWarnings.messages()).toEqual([]);
  }
};
