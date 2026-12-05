import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSTimeField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeField.vue";

import TimeFieldVariations from "./examples/TimeFieldVariations.vue";
import TimeFieldVariationsSource from "./examples/TimeFieldVariations.vue?raw";
import TimeFieldRules from "./examples/TimeFieldRules.vue";
import TimeFieldRulesSource from "./examples/TimeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TimeField',
  component: FSTimeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTimeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Time"
  }
};

export const Variations: Story = {
  render: () => h(TimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldRulesSource } } }
}

// Vidé, le champ n'a plus de durée : il émet `null` (pas `0`).
export const EmptiedEmitsNull: Story = {
  args: {
    label: "Time",
    modelValue: 120,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByDisplayValue("2"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
};
