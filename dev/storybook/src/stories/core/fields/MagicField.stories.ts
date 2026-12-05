import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, within } from "storybook/test";
import { MagicFieldType } from "@dative-gpi/foundation-shared-domain/enums";

import FSMagicField from "@dative-gpi/foundation-core-components/components/fields/FSMagicField.vue";

import MagicFieldVariations from "./examples/MagicFieldVariations.vue";
import MagicFieldVariationsSource from "./examples/MagicFieldVariations.vue?raw";
import MagicFieldSelects from "./examples/MagicFieldSelects.vue";
import MagicFieldSelectsSource from "./examples/MagicFieldSelects.vue?raw";

const meta = {
  title: 'Core/Components/Input fields/MagicField',
  component: FSMagicField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSMagicField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
};

export const Variations: Story = {
  render: () => h(MagicFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldVariationsSource } } }
}

export const Selects: Story = {
  render: () => h(MagicFieldSelects),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldSelectsSource } } }
}

// Un nombre vidé émet `null`, une fois (le champ levait une exception en continuant avec `null.toString()`).
export const EmptiedNumberEmitsNull: Story = {
  args: {
    type: MagicFieldType.NumberField,
    modelValue: "3",
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByDisplayValue("3"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
};

// Variable d'un modèle de tableau de bord : sans groupement, le champ ne choisit que le mode, et « Personalized » est
// émis avec un groupement `null`, choisi ensuite dans chaque tableau de bord (FSPlotPerField n'émettrait rien).
export const PlotPerWithoutGrouping: Story = {
  args: {
    type: MagicFieldType.PlotPerField,
    showGroupingAutocomplete: false,
    modelValue: JSON.stringify({ plotPer: 2, groupingId: null }),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("combobox"));
    // Les éléments du menu de FSAutocompleteField n'ont pas le rôle `option` : on les trouve par leur texte.
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByText("Personalized"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(JSON.stringify({ plotPer: 6, groupingId: null }));
  }
};
