import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import FSPeriodicField from "@dative-gpi/foundation-shared-components/components/fields/periodicField/FSPeriodicField.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSDivider from '@dative-gpi/foundation-shared-components/components/FSDivider.vue';
import { addComponentEmits } from '@/utils/properties';

import PeriodicFieldEmptiedPart from "./examples/PeriodicFieldEmptiedPart.vue";
import PeriodicFieldEmptiedPartSource from "./examples/PeriodicFieldEmptiedPart.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/PeriodicField',
  component: FSPeriodicField,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSPeriodicField),
  },
} satisfies Meta<typeof FSPeriodicField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variations: Story = {
  args: {
    modelValue: "0 7 * * 1"
  },
  render: (args) => ({
    components: { FSPeriodicField, FSCol, FSDivider },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: `
    <FSCol>
      <FSPeriodicField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`
  })
}

// Sans valeur (`null`), le champ s'affiche, sur une période quotidienne au nombre de jours vide.
export const Empty: Story = {
  args: {
    modelValue: null
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("textbox")).toHaveValue("");
  }
};

// Champ composé : vider une partie émet `null` et garde les autres affichées, la compléter émet la valeur entière ;
// un `null` venu du parent (« Reset ») vide tout le champ.
export const EmptiedPart: Story = {
  render: () => h(PeriodicFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: PeriodicFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const days = await canvas.findByDisplayValue("3");
    await userEvent.clear(days);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    // L'heure (8:30) est restée : le cron complété la reprend.
    await userEvent.type(days, "2");
    await expect(await canvas.findByText(`Value: "30 8 */2 * *"`)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(days).toHaveValue("");
  }
};
