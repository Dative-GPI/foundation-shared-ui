import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSSlider from "@dative-gpi/foundation-shared-components/components/FSSlider.vue";

import SliderVariations from "./examples/SliderVariations.vue";
import SliderVariationsSource from "./examples/SliderVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Slider',
  component: FSSlider,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variations: Story = {
  render: () => h(SliderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SliderVariationsSource } } }
}

// Le parent reçoit un seul update:modelValue par changement (relais sans `emits` = deux appels).
export const ChangeEmitsOnce: Story = {
  args: {
    label: "Volume",
    min: 0,
    max: 10,
    step: 1,
    modelValue: 5,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("slider"));
    await userEvent.keyboard("{ArrowRight}");
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(6);
  }
};
