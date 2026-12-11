import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, screen } from "storybook/test";

import FSTranslateTextArea from "@dative-gpi/foundation-shared-components/components/fields/FSTranslateTextArea.vue";

import TranslateTextAreaVariations from "./examples/TranslateTextAreaVariations.vue";
import TranslateTextAreaVariationsSource from "./examples/TranslateTextAreaVariations.vue?raw";

import TranslateTextAreaRules from "./examples/TranslateTextAreaRules.vue";
import TranslateTextAreaRulesSource from "./examples/TranslateTextAreaRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/TranslateTextArea',
  component: FSTranslateTextArea,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSTranslateTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
};

export const Variations: Story = {
  render: () => h(TranslateTextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}

// Modification confirmée : une traduction modifiée puis annulée ne touche pas les traductions du parent, qui ne reçoit rien ;
// rouvert, le dialog montre la traduction d'origine.
export const CancelKeepsTranslations: Story = {
  args: {
    label: "Translated text",
    modelValue: "Hello",
    translations: [{ languageCode: "fr-FR", label: "Bonjour" }],
    "onUpdate:translations": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const openDialog = () => userEvent.click(canvasElement.querySelector<HTMLElement>(".mdi-translate")!.closest<HTMLElement>("button, .fs-button")!);
    await openDialog();
    // Une zone de texte qui s'agrandit double son `textarea` (mesure de la hauteur) : on prend le premier.
    await userEvent.type((await screen.findAllByDisplayValue("Bonjour"))[0], " !");
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(args["onUpdate:translations"]).not.toHaveBeenCalled();
    await expect(args.translations).toEqual([{ languageCode: "fr-FR", label: "Bonjour" }]);
    await openDialog();
    await expect((await screen.findAllByDisplayValue("Bonjour"))[0]).toBeVisible();
  }
};
