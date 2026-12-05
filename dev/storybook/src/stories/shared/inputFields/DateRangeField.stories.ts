import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, screen, waitFor } from "storybook/test";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

import FSDateRangeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateRangeField.vue";

import DateRangeFieldVariations from "./examples/DateRangeFieldVariations.vue";
import DateRangeFieldVariationsSource from "./examples/DateRangeFieldVariations.vue?raw";
import DateRangeFieldRules from "./examples/DateRangeFieldRules.vue";
import DateRangeFieldRulesSource from "./examples/DateRangeFieldRules.vue?raw";

const meta = {
  title: 'Shared/Components/Input fields/DateRangeField',
  component: FSDateRangeField,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSDateRangeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Date range"
  }
};

export const Variations: Story = {
  render: () => h(DateRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldVariationsSource } } }
}

export const Rules: Story = {
  render: () => h(DateRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesSource } } }
}

// Modification confirmée : une période choisie puis annulée est oubliée ; rouvert, le dialog repart de la valeur du parent, et
// « Validate » la renvoie telle quelle.
export const CancelKeepsRange: Story = {
  args: {
    label: "Date range",
    modelValue: [new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Today" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()]);
  }
};

// Les règles du champ se vérifient dans le dialog : une période qu'elles refusent y affiche leur message, et « Validate »
// reste désactivé, le formulaire parent ne la reçoit pas.
export const RulesCheckedBeforeSaving: Story = {
  args: {
    label: "Date range",
    modelValue: [new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()],
    rules: [DateRules.max(new Date(2024, 0, 25).getTime(), "Too late")],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Today" }));
    await expect(await screen.findByText("Too late")).toBeVisible();
    // Un FSButton désactivé n'a plus le rôle `button` (FSCard le rend passif) : on le cherche par son texte.
    await expect((await screen.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
};
