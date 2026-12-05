import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, within } from "storybook/test";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

import { addComponentEmits } from '@/utils/properties';

import FSSelectPlotPer from "@dative-gpi/foundation-shared-components/components/selects/FSSelectPlotPer.vue";

const meta = {
  title: 'Shared/Components/Selects/SelectPlotPer',
  component: FSSelectPlotPer,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSSelectPlotPer)
  }
} satisfies Meta<typeof FSSelectPlotPer>;

export default meta;

type Story = StoryObj<typeof meta>;

// Les modes permis seulement ; choisir un mode émet le mode.
export const AllowedPlotPers: Story = {
  args: {
    allowedPlotPers: [PlotPer.Model, PlotPer.Device],
    modelValue: PlotPer.Device,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("combobox"));
    // Les éléments du menu de FSAutocompleteField n'ont pas le rôle `option` : on les trouve par leur texte.
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(await menu.findByText("Model"));
    await expect(canvasElement.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(PlotPer.Model);
  }
};

// Le slot reçoit le mode choisi, pour afficher ce qui en dépend à côté du sélecteur.
export const WithSlot: Story = {
  args: {
    modelValue: PlotPer.Grouping
  },
  render: (args) => ({
    components: { FSSelectPlotPer },
    setup() {
      return { args };
    },
    template: `
      <FSSelectPlotPer v-bind="args">
        <template #default="{ plotPer }">
          <span>Mode {{ plotPer }}</span>
        </template>
      </FSSelectPlotPer>
    `
  }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Mode 6")).toBeVisible();
  }
};
