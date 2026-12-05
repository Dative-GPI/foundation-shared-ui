import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, screen, waitFor } from "storybook/test";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

import FSDateField from "@dative-gpi/foundation-shared-components/components/fields/FSDateField.vue";

import DateFieldVariations from "./examples/DateFieldVariations.vue";
import DateFieldVariationsSource from "./examples/DateFieldVariations.vue?raw";
import DateFieldRules from "./examples/DateFieldRules.vue";
import DateFieldRulesSource from "./examples/DateFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateField',
  component: FSDateField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSDateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date"
  }
};

export const Variations: Story = {
  render: () => h(DateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateFieldRulesSource } } }
}

// Modification confirmée : une date choisie puis abandonnée (Échap) est oubliée ; rouvert, le calendrier repart de la valeur du
// parent, et « Validate » la renvoie telle quelle.
export const CancelKeepsDate: Story = {
  args: {
    label: "Date",
    modelValue: new Date(2024, 0, 15).getTime(),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    // Le menu s'ouvre avec une transition, pendant laquelle il ne reçoit pas les clics.
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "Today" })));
    await userEvent.keyboard("{Escape}");
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("textbox"));
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "Validate" })));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(new Date(2024, 0, 15).getTime());
  }
};

// Les règles du champ se vérifient dans le menu : une date qu'elles refusent y affiche leur message, et « Validate »
// reste désactivé, le formulaire parent ne la reçoit pas.
export const RulesCheckedBeforeSaving: Story = {
  args: {
    label: "Date",
    modelValue: new Date(2024, 0, 15).getTime(),
    rules: [DateRules.max(new Date(2024, 0, 20).getTime(), "Too late")],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "Today" })));
    await expect(await screen.findByText("Too late")).toBeVisible();
    // Un FSButton désactivé n'a plus le rôle `button` (FSCard le rend passif) : on le cherche par son texte.
    await expect((await screen.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
};
