import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import FSAutocompleteField from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteField.vue";
import FSLexicalField from "@dative-gpi/foundation-shared-components/components/fields/FSLexicalField.vue";
import FSMarkdownField from "@dative-gpi/foundation-shared-components/components/fields/FSMarkdownField.vue";
import FSSelectField from "@dative-gpi/foundation-shared-components/components/fields/FSSelectField.vue";
import FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";
import FSTextArea from "@dative-gpi/foundation-shared-components/components/fields/FSTextArea.vue";
import FSMarkdown from "@dative-gpi/foundation-shared-components/components/FSMarkdown.vue";
import FSLink from "@dative-gpi/foundation-shared-components/components/FSLink.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import { useBreakpoints } from "@dative-gpi/foundation-shared-components/composables";

// Test hors catalogue : les composants qui affichent du texte reçoivent les variables de police (useTextFonts) de leur
// classe fs-text-fonts. Sans elle, leur texte prendrait la taille de son parent au lieu de celle de text-body.
const meta = {
  title: "Tests/TextFonts",
  tags: ["!dev", "!autodocs", "!manifest"]
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const lexicalState = JSON.stringify({ root: { children: [{ children: [{ detail: 0, format: 0, mode: "normal", style: "", text: "Lexical field", type: "text", version: 1 }], direction: "ltr", format: "", indent: 0, type: "paragraph", version: 1 }], direction: "ltr", format: "", indent: 0, type: "root", version: 1 } });

export const BodyFont: Story = {
  render: () => ({
    components: { FSAutocompleteField, FSCol, FSLexicalField, FSLink, FSMarkdown, FSMarkdownField, FSSelectField, FSSpan, FSText, FSTextArea, FSTextField },
    setup() {
      return { lexicalState, selectItems: [{ id: "1", label: "Select option" }], autocompleteItems: [{ id: "1", label: "Autocomplete option" }] };
    },
    template: `
      <FSCol gap="16px">
        <FSText label="Text" />
        <FSSpan label="Span" />
        <FSLink label="Link" href="https://dative-gpi.com" />
        <FSMarkdown content="Markdown" />
        <FSTextField label="Text field label" modelValue="Text field" />
        <FSTextArea label="Text area label" modelValue="Text area" />
        <FSSelectField label="Select field label" :items="selectItems" modelValue="1" />
        <FSAutocompleteField label="Autocomplete field label" :items="autocompleteItems" modelValue="1" />
        <FSMarkdownField label="Markdown field label" modelValue="Markdown field" />
        <FSLexicalField label="Lexical field label" :modelValue="lexicalState" />
      </FSCol>`
  }),
  play: async ({ canvas }) => {
    const sizes: Record<string, string> = useBreakpoints().fontStyles.value;
    // Un v-textarea double son champ d'un second, caché, qui porte la même valeur : le premier est le vrai.
    const textarea = async (value: string) => (await canvas.findAllByDisplayValue(value))[0];
    const texts: [string, HTMLElement][] = [
      ["FSText", await canvas.findByText("Text")],
      ["FSSpan", await canvas.findByText("Span")],
      ["FSLink", await canvas.findByRole("link", { name: "Link" })],
      ["FSMarkdown", await canvas.findByText("Markdown")],
      ["FSTextField", await canvas.findByDisplayValue("Text field")],
      ["FSTextArea", await textarea("Text area")],
      ["FSSelectField", await canvas.findByText("Select option")],
      ["FSAutocompleteField", await canvas.findByText("Autocomplete option")],
      ["FSMarkdownField", await textarea("Markdown field")],
      ["FSLexicalField", await canvas.findByText("Lexical field")]
    ];
    for (const [component, text] of texts) {
      const style = getComputedStyle(text);
      await expect(style.fontSize, component).toBe(sizes["--fs-font-body-font-size"]);
      await expect(style.lineHeight, component).toBe(sizes["--fs-font-body-line-height"]);
      await expect(style.letterSpacing, component).toBe(sizes["--fs-font-body-letter-spacing"]);
    }
  }
};
