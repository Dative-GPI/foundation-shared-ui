import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSColor from "@dative-gpi/foundation-shared-components/components/FSColor.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";

import ColorVariations from "./examples/ColorVariations.vue";
import ColorVariationsSource from "./examples/ColorVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Color',
  component: FSColor,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSColor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    color: "primary"
  },
  render: (args) => ({
    components: { FSColor, FSSpan },
    setup() {
      return { args };
    },
    template: `
      <FSColor
        v-bind="args"
      >
        <FSSpan>
          Colored content
        </FSSpan>
      </FSColor>
    `
  })
};

export const Variations: Story = {
  render: () => h(ColorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorVariationsSource } } }
}