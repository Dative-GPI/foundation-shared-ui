import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addComponentEmits } from '@/utils/properties';

import FSTermField from "@dative-gpi/foundation-shared-components/components/fields/FSTermField.vue";

import TermFieldUseDateExpression from "./examples/TermFieldUseDateExpression.vue";
import TermFieldUseDateExpressionSource from "./examples/TermFieldUseDateExpression.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TermField',
  component: FSTermField,
  args: {
    startDate: 'now - 1d',
    endDate: 'now'
  },
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSTermField),
    variant: {
      control: { type: 'select' },
      options: ['default', 'before-after']
    }
  },
} satisfies Meta<typeof FSTermField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default'
  },
  render: (args) => ({
    components: {
      FSTermField
    },
    setup() {
      return {
        args
      };
    },
    template: `
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `
  }),
};

export const UseDateExpression: Story = {
  render: () => h(TermFieldUseDateExpression),
  parameters: { controls: { disable: true }, docs: { source: { code: TermFieldUseDateExpressionSource } } }
};
