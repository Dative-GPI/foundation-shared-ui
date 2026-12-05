import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import { addComponentEmits } from '@/utils/properties';

import FSTermField from "@dative-gpi/foundation-shared-components/components/fields/FSTermField.vue";

import TermFieldUseDateExpression from "./examples/TermFieldUseDateExpression.vue";
import TermFieldUseDateExpressionSource from "./examples/TermFieldUseDateExpression.vue?raw";
import TermFieldEmptiedPart from "./examples/TermFieldEmptiedPart.vue";
import TermFieldEmptiedPartSource from "./examples/TermFieldEmptiedPart.vue?raw";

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

// Nombre vidé : pas de période (`null`, plus « now - 1d » inventé), « Past x days » reste choisi ; nombre saisi : la
// période ; « Reset » vide le champ.
export const EmptiedPart: Story = {
  render: () => h(TermFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: TermFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const count = await canvas.findByDisplayValue("3");
    await userEvent.clear(count);
    await expect(await canvas.findByText("Value: [null,null]")).toBeVisible();
    await expect(canvas.getByText("Past x days")).toBeVisible();
    await expect(count).toHaveValue("");
    await userEvent.type(count, "5");
    await expect(await canvas.findByText('Value: ["now - 5d","now"]')).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: [null,null]")).toBeVisible();
    await expect(canvas.queryByText("Past x days")).toBeNull();
  }
};
