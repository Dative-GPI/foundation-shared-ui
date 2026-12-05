import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSCard from '@dative-gpi/foundation-shared-components/components/FSCard.vue';

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import { captureVueWarnings } from "../utils/vueWarnings";

import ChipVariations from "./examples/ChipVariations.vue";
import ChipVariationsSource from "./examples/ChipVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Chip',
  component: FSChip,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSCard], FSChip),
    ...addComponentEmits(FSChip)
  },
} satisfies Meta<typeof FSChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    color: 'primary',
    variant: 'standard',
    label: 'I am a chip to dative-gpi',
    clickable: false,
  },
  render: (args) => ({
    components: { FSChip, FSText, FSSpan, FSIcon },
    setup() {
      return { args }
    },
    template: `
      <FSChip 
        v-bind="args"
      />
      `
  })
}

export const Variations: Story = {
  render: () => h(ChipVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipVariationsSource } } }
}

// La variante gradient prend un tableau de couleurs (ColorEnum ou couleur libre), sans avertissement de Vue.
let gradientWarnings: ReturnType<typeof captureVueWarnings>;
export const Gradient: Story = {
  args: {
    label: "Gradient",
    variant: "gradient",
    color: [ColorEnum.Primary, "#00FFFF"]
  },
  beforeEach: () => {
    gradientWarnings = captureVueWarnings();
    return gradientWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Gradient")).toBeVisible();
    await expect(gradientWarnings.messages()).toEqual([]);
  }
};
