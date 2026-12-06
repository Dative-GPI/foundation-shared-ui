import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, screen } from "storybook/test";

import FSTranslateField from "@dative-gpi/foundation-shared-components/components/fields/FSTranslateField.vue";

import TranslateFieldVariations from "./examples/TranslateFieldVariations.vue";
import TranslateFieldVariationsSource from "./examples/TranslateFieldVariations.vue?raw";

import TranslateFieldRules from "./examples/TranslateFieldRules.vue";
import TranslateFieldRulesSource from "./examples/TranslateFieldRules.vue?raw";

import TranslateFieldCancel from "./examples/TranslateFieldCancel.vue";
import TranslateFieldCancelSource from "./examples/TranslateFieldCancel.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TranslateField',
  component: FSTranslateField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTranslateField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Le libellé est une prop de FSTextField et le clic un de ses événements : le champ les reprend et les transmet,
// le clic une seule fois.
export const Default: Story = {
  args: {
    label: "Translated text",
    modelValue: "Hello there",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Translated text")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
};

export const Variations: Story = {
  render: () => h(TranslateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TranslateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldRulesSource } } }
}

// Vider une traduction avec le bouton d'effacement la remet à "" : une traduction est une chaîne (`Translation`),
// jamais null. Le dialog est rendu hors du canvas (overlay Vuetify), d'où `screen`.
export const ClearTranslation: Story = {
  args: {
    label: "Translated text",
    modelValue: "Hello",
    translations: [{ languageCode: "fr-FR", label: "Bonjour" }],
    "onUpdate:translations": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(canvasElement.querySelector<HTMLElement>(".mdi-translate")!.closest<HTMLElement>("button, .fs-button")!);
    const translation = await screen.findByDisplayValue("Bonjour");
    await userEvent.click(translation.closest(".v-field")!.querySelector<HTMLElement>(".v-field__clearable .v-icon")!);
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:translations"]).toHaveBeenCalledWith([{ languageCode: "fr-FR", label: "" }]);
  }
};

// Brouillon : une traduction modifiée puis annulée ne change rien chez le parent, et le dialog rouvert montre la valeur.
export const CancelKeepsTranslations: Story = {
  render: () => h(TranslateFieldCancel),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldCancelSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const openDialog = () => userEvent.click(canvasElement.querySelector<HTMLElement>(".mdi-translate")!.closest<HTMLElement>("button, .fs-button")!);
    await openDialog();
    await userEvent.type(await screen.findByDisplayValue("Bonjour"), " !");
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(await canvas.findByText('Value: [{"languageCode":"fr-FR","label":"Bonjour"}]')).toBeVisible();
    await openDialog();
    await expect(await screen.findByDisplayValue("Bonjour")).toBeVisible();
  }
};
