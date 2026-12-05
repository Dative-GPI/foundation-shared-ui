import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { defineComponent } from 'vue';
import { expect, fn } from "storybook/test";

import { Address } from "@dative-gpi/foundation-shared-domain/models";

import { addComponentEmits } from '@/utils/properties';

import FSMapAddressField from "@dative-gpi/foundation-shared-components/components/fields/FSMapAddressField.vue";
import FSRow from '@dative-gpi/foundation-shared-components/components/FSRow.vue';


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

// Latitude vidée : plus d'adresse, le champ émet `null` (pas l'adresse à la latitude 0).
export const EmptiedLatitudeEmitsNull: Story = {
  args: {
    label: "Address",
    modelValue: new Address({
      placeId: "1",
      placeLabel: "Lyon",
      formattedAddress: "Lyon, France",
      locality: "Lyon",
      country: "France",
      latitude: 45.75,
      longitude: 4.85
    }),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByDisplayValue("45.75"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
    await expect(canvas.getByDisplayValue("4.85")).toBeVisible();
  }
};
