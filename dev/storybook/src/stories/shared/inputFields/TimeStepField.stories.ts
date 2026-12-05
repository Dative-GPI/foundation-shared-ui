import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import FSTimeStepField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeStepField.vue";

import { addComponentEmits } from '@/utils/properties';

import { captureVueWarnings } from "../../utils/vueWarnings";

const meta = {
  title: 'Shared/Components/Input fields/TimeStepField',
  component: FSTimeStepField,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSTimeStepField),
    rules: {
      control: {
        type: 'select'
      } 
    }
  }
} satisfies Meta<typeof FSTimeStepField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args : {
    modelValue: { unit: 4, value: 1 }
  },
  render: (args) => ({
    components: { FSTimeStepField },
    setup() {
      return { args };
    },
    template: `
    <FSTimeStepField
      v-model="args.modelValue"
      v-bind="args"
    />`
  })
}

// Sans valeur (`null`), le champ s'affiche sans avertissement de Vue : `modelValue` est optionnel.
let emptyWarnings: ReturnType<typeof captureVueWarnings>;
export const Empty: Story = {
  args: {
    label: "Time step",
    modelValue: null
  },
  beforeEach: () => {
    emptyWarnings = captureVueWarnings();
    return emptyWarnings.restore;
  },
  play: async () => {
    await expect(emptyWarnings.messages()).toEqual([]);
  }
};
