import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSTimeStepField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeStepField.vue";

import { addComponentEmits } from '@/utils/properties';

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
export const Empty: Story = {
  args: {
    label: "Time step",
    modelValue: null
  }
};

// Vidé, le champ n'a plus de pas de temps : il émet `null` (pas `{ value: 0, unit }`).
export const EmptiedEmitsNull: Story = {
  args: {
    label: "Time step",
    modelValue: { unit: 4, value: 5 },
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByDisplayValue("5"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
};
