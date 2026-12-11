import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSNumberField from "@dative-gpi/foundation-shared-components/components/fields/FSNumberField.vue";

import NumberFieldVariations from "./examples/NumberFieldVariations.vue";
import NumberFieldVariationsSource from "./examples/NumberFieldVariations.vue?raw";
import NumberFieldRules from "./examples/NumberFieldRules.vue";
import NumberFieldRulesSource from "./examples/NumberFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/NumberField',
  component: FSNumberField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSNumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Le libellé est une prop de FSTextField et le clic un de ses événements : le champ les reprend et les transmet,
// le clic une seule fois.
export const Default: Story = {
  args: {
    label: "Number",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Number")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
};

export const Variations: Story = {
  render: () => h(NumberFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(NumberFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldRulesSource } } }
}

// Vidé au clavier, comme avec le bouton d'effacement, le champ n'a plus de valeur : il émet `null` (pas `0`).
export const EmptiedEmitsNull: Story = {
  args: {
    label: "Number",
    modelValue: 12,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByRole("textbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
};
