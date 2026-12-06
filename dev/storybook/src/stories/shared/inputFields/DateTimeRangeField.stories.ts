import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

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
