import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn } from "storybook/test";

import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";

import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";

import ButtonCheckbox from "./examples/ButtonCheckbox.vue";
import ButtonCheckboxSource from "./examples/ButtonCheckbox.vue?raw";
import ButtonColors from "./examples/ButtonColors.vue";
import ButtonColorsSource from "./examples/ButtonColors.vue?raw";
import ButtonContentVariant from "./examples/ButtonContentVariant.vue";
import ButtonContentVariantSource from "./examples/ButtonContentVariant.vue?raw";
import ButtonCustomSize from "./examples/ButtonCustomSize.vue";
import ButtonCustomSizeSource from "./examples/ButtonCustomSize.vue?raw";
import ButtonFile from "./examples/ButtonFile.vue";
import ButtonFileSource from "./examples/ButtonFile.vue?raw";
import ButtonLinks from "./examples/ButtonLinks.vue";
import ButtonLinksSource from "./examples/ButtonLinks.vue?raw";
import ButtonPredefined from "./examples/ButtonPredefined.vue";
import ButtonPredefinedSource from "./examples/ButtonPredefined.vue?raw";
import ButtonSubmitForm from "./examples/ButtonSubmitForm.vue";
import ButtonSubmitFormSource from "./examples/ButtonSubmitForm.vue?raw";
import ButtonVariations from "./examples/ButtonVariations.vue";
import ButtonVariationsSource from "./examples/ButtonVariations.vue?raw";

const meta = {
  title: "Shared/Components/Button",
  component: FSButton,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSCard], FSButton),
    ...addComponentEmits(FSButton),
    variant: {
      control: { type: "radio" },
      options: ["standard", "full", "icon"]
    }
  }
} satisfies Meta<typeof FSButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "I am a button",
    icon: "mdi-plus-circle-outline"
  },
  render: (args) => ({
    components: { FSButton },
    setup() {
      return { args };
    },
    template: `
    <FSButton v-bind="args" />`
  })
};

// The stories below render an example SFC: its source is the snippet (`.storybook/exampleSnippets.ts`) and the code
// shown in the docs (`docs.source.code`). An example has no args, so no controls.

export const Variations: Story = {
  render: () => h(ButtonVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonVariationsSource } } }
};

export const ColorVariations: Story = {
  render: () => h(ButtonColors),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonColorsSource } } }
};

export const ContentVariant: Story = {
  render: () => h(ButtonContentVariant),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonContentVariantSource } } }
};

export const Predefined: Story = {
  render: () => h(ButtonPredefined),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonPredefinedSource } } }
};

export const File: Story = {
  render: () => h(ButtonFile),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonFileSource } } }
};

export const Links: Story = {
  render: () => h(ButtonLinks),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonLinksSource } } }
};

export const Submit: Story = {
  render: () => h(ButtonSubmitForm),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonSubmitFormSource } } }
};

export const Checkbox: Story = {
  render: () => h(ButtonCheckbox),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonCheckboxSource } } }
};

export const CustomButton: Story = {
  render: () => h(ButtonCustomSize),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonCustomSizeSource } } }
};

// Un clic sur le bouton émet un seul `click` (FSButton relaie le click de FSCard).
export const ClickEmitsOnce: Story = {
  args: {
    label: "Save",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Save" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
};
