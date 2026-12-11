import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import FSTimeField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeField.vue";

import TimeFieldVariations from "./examples/TimeFieldVariations.vue";
import TimeFieldVariationsSource from "./examples/TimeFieldVariations.vue?raw";
import TimeFieldRules from "./examples/TimeFieldRules.vue";
import TimeFieldRulesSource from "./examples/TimeFieldRules.vue?raw";

import TimeFieldEmptiedPart from "./examples/TimeFieldEmptiedPart.vue";
import TimeFieldEmptiedPartSource from "./examples/TimeFieldEmptiedPart.vue?raw";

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

// Champ composé : vider une partie émet `null` et garde les autres affichées, la compléter émet la valeur entière ;
// un `null` venu du parent (« Reset ») vide tout le champ.
export const EmptiedPart: Story = {
  render: () => h(TimeFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const time = await canvas.findByDisplayValue("3");
    await userEvent.clear(time);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByText(/^Days?$/)).toBeVisible();
    await userEvent.type(time, "5");
    await expect(await canvas.findByText("Value: 432000")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(time).toHaveValue("");
    await expect(canvas.getByText(/^Seconds?$/)).toBeVisible();
  }
};
