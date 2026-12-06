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

// Le menu est un formulaire, que « Validate » soumet : une date que les règles du champ refusent y affiche leur message, le
// menu reste ouvert sans rien émettre, et « Validate » reste désactivé jusqu'à ce que la date soit corrigée.
export const RulesCheckedOnValidate: Story = {
  args: {
    label: "Date",
    modelValue: new Date(2024, 0, 15).getTime(),
    rules: [DateRules.max(new Date(2024, 0, 20).getTime(), "Too late")],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    // Un FSButton désactivé n'a plus le rôle `button` (FSCard le rend passif) : on le cherche par son texte.
    const validateDisabled = async () => (await screen.findByText("Validate")).closest(".fs-card-disabled") != null;
    await userEvent.click(canvas.getByRole("textbox"));
    // Le menu s'ouvre avec une transition, pendant laquelle il ne reçoit pas les clics.
    await waitFor(async () => userEvent.click(await screen.findByRole("button", { name: "25" })));
    // Rien avant la soumission : le formulaire vérifie ses règles quand on valide.
    await expect(screen.queryByText("Too late")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Validate" }));
    await expect(await screen.findByText("Too late")).toBeVisible();
    await expect(await validateDisabled()).toBe(true);
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "10" }));
    await waitFor(() => expect(screen.queryByText("Too late")).toBeNull());
    await expect(await validateDisabled()).toBe(false);
    await userEvent.click(screen.getByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    // Minuit du 10 janvier dans le fuseau de l'application, qui n'est pas forcément celui du navigateur.
    const [saved] = args["onUpdate:modelValue"].mock.calls[0];
    await expect(Math.abs(saved - Date.UTC(2024, 0, 10))).toBeLessThanOrEqual(14 * 60 * 60 * 1000);
  }
};
