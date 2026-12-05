import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSDurationField from "@dative-gpi/foundation-shared-components/components/fields/FSDurationField.vue";
import FSNumberField from "@dative-gpi/foundation-shared-components/components/fields/FSNumberField.vue";

import DurationFieldVariations from "./examples/DurationFieldVariations.vue";
import DurationFieldVariationsSource from "./examples/DurationFieldVariations.vue?raw";
import DurationFieldEmptiedPart from "./examples/DurationFieldEmptiedPart.vue";
import DurationFieldEmptiedPartSource from "./examples/DurationFieldEmptiedPart.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DurationField',
  component: FSDurationField,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSNumberField], FSDurationField),
    ...addComponentEmits(FSDurationField)
  },
} satisfies Meta<typeof FSDurationField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelValue: 5400000
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: `
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `
  }),
};

export const Disabled: Story = {
  args: {
    modelValue: 9000000,
    disabled: true
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: `
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `
  }),
};

export const WithConstraints: Story = {
  args: {
    modelValue: 7200000,
    minDuration: 3600000,
    maxDuration: 28800000,
    label: "Duration (between 1h and 8h)"
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: `
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `
  }),
};

export const Variations: Story = {
  render: () => h(DurationFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldVariationsSource } } }
};

// Heures vidées : 30 minutes ; minutes vidées aussi : pas de durée (`null`, plus `0`) ; « Reset » vide le champ.
export const EmptiedPart: Story = {
  render: () => h(DurationFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const hours = await canvas.findByDisplayValue("2");
    const minutes = canvas.getByDisplayValue("30");
    await userEvent.clear(hours);
    await expect(await canvas.findByText("Value: 1800000")).toBeVisible();
    await userEvent.clear(minutes);
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(hours).toHaveValue("");
    await expect(minutes).toHaveValue("");
    await userEvent.type(minutes, "15");
    await expect(await canvas.findByText("Value: 900000")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(minutes).toHaveValue("");
  }
};
