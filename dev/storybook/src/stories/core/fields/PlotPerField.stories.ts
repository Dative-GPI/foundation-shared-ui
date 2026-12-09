import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, within } from "storybook/test";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

import { addComponentEmits } from '@/utils/properties';

import FSPlotPerField from "@dative-gpi/foundation-core-components/components/fields/FSPlotPerField.vue";

import PlotPerFieldEmptiedPart from "./examples/PlotPerFieldEmptiedPart.vue";
import PlotPerFieldEmptiedPartSource from "./examples/PlotPerFieldEmptiedPart.vue?raw";

const meta = {
  title: 'Core/Components/Fields/PlotPerField',
  component: FSPlotPerField,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSPlotPerField)
  }
} satisfies Meta<typeof FSPlotPerField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelValue: { plotPer: PlotPer.Device, groupingId: null }
  }
};

// « Show only grouping selector » d'une variable de tableau de bord : le mode est imposé, seul le groupement se choisit.
export const HidePlotPer: Story = {
  args: {
    hidePlotPer: true,
    modelValue: { plotPer: PlotPer.Grouping, groupingId: "1" }
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Grouping 1")).toBeVisible();
    await expect(canvas.queryByText("Personalized")).toBeNull();
  }
};

// Groupement vidé : pas de valeur (`null`), « Personalized » reste choisi ; un groupement choisi : la valeur entière ;
// « Reset » vide le champ.
export const EmptiedPart: Story = {
  render: () => h(PlotPerFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: PlotPerFieldEmptiedPartSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(await canvas.findByText("Grouping 1")).toBeVisible();
    // Le bouton d'effacement du groupement, le second champ.
    await userEvent.click([...canvasElement.querySelectorAll(".mdi-close")].at(-1)!.closest("button")!);
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(canvas.getByText("Personalized")).toBeVisible();
    await userEvent.click(canvas.getAllByRole("combobox")[1]);
    // Les éléments du menu de FSAutocompleteField n'ont pas le rôle `option` : on les trouve par leur texte.
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByText("Grouping 2"));
    await expect(await canvas.findByText('Value: {"plotPer":6,"groupingId":"2"}')).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(canvas.queryByText("Personalized")).toBeNull();
  }
};
