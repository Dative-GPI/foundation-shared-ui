import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { defineComponent } from "vue";
import { expect, fn, screen, waitFor } from "storybook/test";

import { addComponentEmits } from "@/utils/properties";

import { Address } from "@dative-gpi/foundation-shared-domain/models";

import FSMapAddressField from "@dative-gpi/foundation-shared-components/components/fields/FSMapAddressField.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";


import MapAddressFieldEmptiedPart from "./examples/MapAddressFieldEmptiedPart.vue";
import MapAddressFieldEmptiedPartSource from "./examples/MapAddressFieldEmptiedPart.vue?raw";

const meta = {
  title: "Shared/Components/MapAddressField",
  component: FSMapAddressField,
  tags: ["autodocs"],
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

// Déplacer la carte n'écrit rien dans le champ : ni l'adresse, ni le centre, calculé à partir d'elle (Vue avertirait,
// et la story échouerait). La carte reste où l'utilisateur l'a laissée ; choisir une adresse la recentre.
export const DraggedMap: Story = {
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
  play: async ({ args, canvas, userEvent }) => {
    // La carte s'ouvre centrée sur l'adresse : la position de départ du marqueur est le centre.
    const marker = await canvas.findByTitle("Address");
    const map = marker.closest(".leaflet-container") as HTMLElement;
    const markerLeft = () => marker.getBoundingClientRect().left;
    const centerLeft = markerLeft();

    // Un seul mouvement de souris, donc sans élan : la carte annonce son nouveau centre dès que le bouton est relâché.
    await userEvent.pointer([
      { keys: "[MouseLeft>]", target: map, coords: { clientX: 300, clientY: 100 } },
      { target: map, coords: { clientX: 400, clientY: 100 } },
      { keys: "[/MouseLeft]" }
    ]);
    await userEvent.click(canvas.getByRole("combobox"));
    const place = await screen.findByText("Dative, Rue de Norvège, Colombier-Saugnieu, France");
    await expect(markerLeft()).toBe(centerLeft + 100);
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();

    await userEvent.click(place);
    await waitFor(() => expect(Math.abs(markerLeft() - centerLeft)).toBeLessThanOrEqual(1));
  }
};
