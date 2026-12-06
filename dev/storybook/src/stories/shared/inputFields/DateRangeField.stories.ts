import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

import FSDateRangeField from "@dative-gpi/foundation-shared-components/components/fields/FSDateRangeField.vue";

import DateRangeFieldVariations from "./examples/DateRangeFieldVariations.vue";
import DateRangeFieldVariationsSource from "./examples/DateRangeFieldVariations.vue?raw";
import DateRangeFieldRules from "./examples/DateRangeFieldRules.vue";
import DateRangeFieldRulesSource from "./examples/DateRangeFieldRules.vue?raw";
import DateRangeFieldRulesEachDate from "./examples/DateRangeFieldRulesEachDate.vue";
import DateRangeFieldRulesEachDateSource from "./examples/DateRangeFieldRulesEachDate.vue?raw";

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

// Les règles d'une période s'appliquent à chacune de ses dates : une période dans les bornes est valide à la soumission
// du formulaire.
export const RulesCheckEachDate: Story = {
  render: () => h(DateRangeFieldRulesEachDate),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesEachDateSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByText("Form validity: true")).toBeVisible();
  }
};

// Une règle que les deux dates refusent affiche son message une fois.
export const RuleMessageShownOnce: Story = {
  args: {
    label: "Date range",
    modelValue: [new Date(2024, 1, 1).getTime(), new Date(2024, 1, 5).getTime()],
    rules: [DateRules.max(new Date(2024, 0, 31).getTime(), "Too late")]
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Too late")).toBeVisible();
  }
};
