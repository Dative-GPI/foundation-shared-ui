import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, screen, waitFor } from "storybook/test";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

import FSDateTimeRangeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateTimeRangeField.vue";

import DateTimeRangeFieldVariations from "./examples/DateTimeRangeFieldVariations.vue";
import DateTimeRangeFieldVariationsSource from "./examples/DateTimeRangeFieldVariations.vue?raw";
import DateTimeRangeFieldRules from "./examples/DateTimeRangeFieldRules.vue";
import DateTimeRangeFieldRulesSource from "./examples/DateTimeRangeFieldRules.vue?raw";
import DateTimeRangeFieldRulesEachDate from "./examples/DateTimeRangeFieldRulesEachDate.vue";
import DateTimeRangeFieldRulesEachDateSource from "./examples/DateTimeRangeFieldRulesEachDate.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateTimeRangeField',
  component: FSDateTimeRangeField,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDateTimeRangeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date & time range"
  }
};

export const Variations: Story = {
  render: () => h(DateTimeRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeRangeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateTimeRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeRangeFieldRulesSource } } }
}

// Les règles d'une période s'appliquent à chacune de ses dates : une période dans les bornes est valide à la soumission
// du formulaire.
export const RulesCheckEachDate: Story = {
  render: () => h(DateTimeRangeFieldRulesEachDate),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeRangeFieldRulesEachDateSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByText("Form validity: true")).toBeVisible();
  }
};

// Une règle que les deux dates refusent affiche son message une fois.
export const RuleMessageShownOnce: Story = {
  args: {
    label: "Date time range",
    modelValue: [new Date(2024, 1, 1, 9, 30).getTime(), new Date(2024, 1, 5, 18, 0).getTime()],
    rules: [DateRules.max(new Date(2024, 0, 31).getTime(), "Too late")]
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Too late")).toBeVisible();
  }
};

// Modification confirmée : une période choisie puis annulée est oubliée ; rouvert, le dialog repart de la valeur du parent, et
// « Validate » la renvoie telle quelle.
export const CancelKeepsRange: Story = {
  args: {
    label: "Date time range",
    modelValue: [new Date(2024, 0, 15, 9, 30).getTime(), new Date(2024, 0, 20, 18, 0).getTime()],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Today" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024, 0, 15, 9, 30).getTime(), new Date(2024, 0, 20, 18, 0).getTime()]);
  }
};

// Le dialog est un formulaire, que « Validate » soumet : une période que les règles du champ refusent y affiche leur
// message, le dialog reste ouvert sans rien émettre, et « Validate » reste désactivé. Rouvert, il repart de la valeur
// du parent, sans message.
export const RulesCheckedOnValidate: Story = {
  args: {
    label: "Date time range",
    modelValue: [new Date(2024, 0, 15, 9, 30).getTime(), new Date(2024, 0, 20, 18, 0).getTime()],
    rules: [DateRules.max(new Date(2024, 0, 25).getTime(), "Too late")],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Today" }));
    // Rien avant la soumission : le formulaire vérifie ses règles quand on valide.
    await expect(screen.queryByText("Too late")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Validate" }));
    await expect(await screen.findByText("Too late")).toBeVisible();
    // Désactivé tant que la saisie n'est pas valide. Un FSButton désactivé n'a plus le rôle `button` : on le cherche par
    // son texte.
    await expect((await screen.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await userEvent.click(canvas.getByRole("textbox"));
    await waitFor(() => expect(screen.queryByText("Too late")).toBeNull());
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024, 0, 15, 9, 30).getTime(), new Date(2024, 0, 20, 18, 0).getTime()]);
  }
};
