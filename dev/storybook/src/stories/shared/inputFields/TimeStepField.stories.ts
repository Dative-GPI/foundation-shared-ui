import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import FSTimeStepField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeStepField.vue";

import { addComponentEmits } from '@/utils/properties';

import TimeStepFieldEmptiedPart from "./examples/TimeStepFieldEmptiedPart.vue";
import TimeStepFieldEmptiedPartSource from "./examples/TimeStepFieldEmptiedPart.vue?raw";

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

// Champ composé : vider une partie émet `null` et garde les autres affichées, la compléter émet la valeur entière ;
// un `null` venu du parent (« Reset ») vide tout le champ.
export const EmptiedPart: Story = {
  render: () => h(TimeStepFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeStepFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const value = await canvas.findByDisplayValue("3");
    await userEvent.clear(value);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByText(/^Days?$/)).toBeVisible();
    await userEvent.type(value, "5");
    await expect(await canvas.findByText(`Value: {"value":5,"unit":5}`)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(value).toHaveValue("");
    await expect(canvas.getByText(/^Seconds?$/)).toBeVisible();
  }
};
