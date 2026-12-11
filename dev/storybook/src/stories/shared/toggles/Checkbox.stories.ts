import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";

import CheckboxVariations from "./examples/CheckboxVariations.vue";
import CheckboxVariationsSource from "./examples/CheckboxVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Toggles/Checkbox',
  component: FSCheckbox,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// La story tient lieu de v-model : la valeur émise redescend dans le composant, qui se coche puis se décoche.
export const Default: Story = {
  args: {
    label: "Checkbox",
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(canvas.getByText("Checkbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(true);
    await expect(canvasElement.querySelector(".mdi-checkbox-marked")).not.toBeNull();
    await userEvent.click(canvas.getByText("Checkbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(false);
    await expect(canvasElement.querySelector(".mdi-checkbox-blank-outline")).not.toBeNull();
  }
};

export const Variations: Story = {
  render: () => h(CheckboxVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CheckboxVariationsSource } } }
}