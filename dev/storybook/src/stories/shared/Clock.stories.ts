import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSSlider from "@dative-gpi/foundation-shared-components/components/FSSlider.vue";
import FSClock from "@dative-gpi/foundation-shared-components/components/FSClock.vue";

import ClockVariations from "./examples/ClockVariations.vue";
import ClockVariationsSource from "./examples/ClockVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Clock',
  component: FSClock,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSSlider], FSClock),
    ...addComponentEmits(FSClock)
  },
} satisfies Meta<typeof FSClock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelValue: 3600000,
    slider: true
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: `
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `
  }),
};

export const WithoutSlider: Story = {
  args: {
    modelValue: 5400000,
    slider: false
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: `
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `
  }),
};

export const Disabled: Story = {
  args: {
    modelValue: 7200000,
    slider: true,
    disabled: true
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: `
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `
  }),
};

export const Variations: Story = {
  render: () => h(ClockVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ClockVariationsSource } } }
};
