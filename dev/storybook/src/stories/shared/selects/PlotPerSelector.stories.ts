import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSPlotPerSelector from '@dative-gpi/foundation-core-components/components/selects/FSPlotPerSelector.vue';

const meta: Meta<typeof FSPlotPerSelector> = {
  title: 'Core/Components/Selects/PlotPerSelector',
  component: FSPlotPerSelector,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([],FSPlotPerSelector),
    ...addComponentEmits(FSPlotPerSelector),
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSPlotPerSelector },
    setup() {
      return { args };
    },
    template: `
    <FSPlotPerSelector
	    v-model="args.modelValue"
	  />`,
  }),
  args: {
    modelValue: {
      plotPer: 0,
      groupingId: null,
    }
  },
};

// Le sélecteur n'émet que quand l'utilisateur change le mode : afficher une valeur venue du parent n'émet rien.
export const EmitsOnlyOnChange: Story = {
  args: {
    modelValue: { plotPer: PlotPer.Model, groupingId: null },
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Model")).toBeVisible();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
};
