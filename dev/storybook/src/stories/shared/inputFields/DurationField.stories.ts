import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSDurationField from "@dative-gpi/foundation-shared-components/components/fields/FSDurationField.vue";
import FSNumberField from "@dative-gpi/foundation-shared-components/components/fields/FSNumberField.vue";

import DurationFieldVariations from "./examples/DurationFieldVariations.vue";
import DurationFieldVariationsSource from "./examples/DurationFieldVariations.vue?raw";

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
