import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSPeriodicField from "@dative-gpi/foundation-shared-components/components/fields/periodicField/FSPeriodicField.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSDivider from '@dative-gpi/foundation-shared-components/components/FSDivider.vue';
import { addComponentEmits } from '@/utils/properties';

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

// Nombre de jours vidé : pas de périodicité, le champ émet `null` (pas un cron `*/0`).
export const EmptiedDaysEmitsNull: Story = {
  args: {
    modelValue: "0 7 */3 * *",
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByDisplayValue("3"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
};

// Sans valeur (`null`), le champ s'affiche, sur une période quotidienne au nombre de jours vide.
export const Empty: Story = {
  args: {
    modelValue: null
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("textbox")).toHaveValue("");
  }
};
