import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { defineComponent } from 'vue';
import { expect } from "storybook/test";

import { Address } from "@dative-gpi/foundation-shared-domain/models";

import { addComponentEmits } from '@/utils/properties';

import FSMapAddressField from "@dative-gpi/foundation-shared-components/components/fields/FSMapAddressField.vue";
import FSRow from '@dative-gpi/foundation-shared-components/components/FSRow.vue';


import MapAddressFieldEmptiedPart from "./examples/MapAddressFieldEmptiedPart.vue";
import MapAddressFieldEmptiedPartSource from "./examples/MapAddressFieldEmptiedPart.vue?raw";

const meta = {
  title: 'Shared/Components/MapAddressField',
  component: FSMapAddressField,
  tags: ['autodocs'],
  args: {
    icon: "mdi-map-marker"
  },
  argTypes: {
    ...addComponentEmits(FSMapAddressField)
  },
} satisfies Meta<typeof FSMapAddressField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MapAddressField: Story = {
  args: {
    label: "",
    icon: "mdi-map-marker",
    color: "primary",
    modelValue: null
  },
  render: (args) =>
    defineComponent({
      components: { 
        FSMapAddressField,
        FSRow
      },
      inheritAttrs: false,
      setup() {
        return { args };
      },
      template: `
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `,
    }),
};

// Champ composé : vider une partie émet `null` et garde les autres affichées, la compléter émet la valeur entière ;
// un `null` venu du parent (« Reset ») vide tout le champ.
export const EmptiedPart: Story = {
  render: () => h(MapAddressFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: MapAddressFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const latitude = await canvas.findByDisplayValue("45.75");
    await userEvent.clear(latitude);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByDisplayValue("4.85")).toBeVisible();
    await userEvent.type(latitude, "45.7");
    await expect(await canvas.findByText("Value: 45.7, 4.85", {}, { timeout: 3000 })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(latitude).toHaveValue("");
    await expect(canvas.queryByDisplayValue("4.85")).toBeNull();
  }
};
