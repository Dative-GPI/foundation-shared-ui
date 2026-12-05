import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, screen, waitFor } from "storybook/test";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

import FSDateTimeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateTimeField.vue";

import DateTimeFieldVariations from "./examples/DateTimeFieldVariations.vue";
import DateTimeFieldVariationsSource from "./examples/DateTimeFieldVariations.vue?raw";
import DateTimeFieldRules from "./examples/DateTimeFieldRules.vue";
import DateTimeFieldRulesSource from "./examples/DateTimeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateTimeField',
  component: FSDateTimeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDateTimeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date & time"
  }
};

export const Variations: Story = {
  render: () => h(DateTimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateTimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeFieldRulesSource } } }
}

// Modification confirmée : sans date choisie, « Validate » est désactivé ; le champ n'émet jamais une date inventée (1970 + l'heure).
export const ValidateNeedsDate: Story = {
  args: {
    label: "Date & time",
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    // Un FSButton désactivé n'a plus le rôle `button` (FSCard le rend passif) : on le cherche par son texte.
    const validate = await screen.findByText("Validate");
    await expect(validate.closest(".fs-card-disabled")).not.toBeNull();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
};

// Modification confirmée : rouvert sans rien changer, « Validate » (date, puis heure) renvoie la valeur du parent telle quelle.
export const ValidateKeepsValue: Story = {
  args: {
    label: "Date & time",
    modelValue: new Date(2024, 0, 15, 9, 30).getTime(),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    // Le menu, puis le passage à l'heure, s'animent : pendant la transition, ils ne reçoivent pas les clics.
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "Validate" })));
    await waitFor(async () => {
      await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
      await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(new Date(2024, 0, 15, 9, 30).getTime());
    });
  }
};

// Les règles du champ se vérifient à l'heure, qui complète la date : une date-heure qu'elles refusent y affiche leur
// message, et « Validate » reste désactivé, le formulaire parent ne la reçoit pas.
export const RulesCheckedBeforeSaving: Story = {
  args: {
    label: "Date & time",
    modelValue: new Date(2024, 0, 15, 9, 30).getTime(),
    rules: [DateRules.max(new Date(2024, 0, 20).getTime(), "Too late")],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "Today" })));
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "Validate" })));
    await expect(await screen.findByText("Too late")).toBeVisible();
    // Un FSButton désactivé n'a plus le rôle `button` (FSCard le rend passif) : on le cherche par son texte.
    // Celui de l'heure, la seconde étape.
    await expect((await screen.findAllByText("Validate")).at(-1)!.closest(".fs-card-disabled")).not.toBeNull();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
};
