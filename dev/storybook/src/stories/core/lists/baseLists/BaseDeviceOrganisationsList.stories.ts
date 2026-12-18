import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { DEVICEORGANISATIONS } from "@/mocks";
import { requestedUrls } from "@/plugins/axiosmock";
import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";

import FSVirtualTable from "@dative-gpi/foundation-core-components/components/lists/FSVirtualTable.vue";
import FSBaseDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSBaseDeviceOrganisationsList.vue";

const meta: Meta<typeof FSBaseDeviceOrganisationsList> = {
  title: "Core/Components/Lists/Base Lists/BaseDeviceOrganisationsList",
  component: FSBaseDeviceOrganisationsList,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSVirtualTable], FSBaseDeviceOrganisationsList),
    ...addComponentEmits(FSBaseDeviceOrganisationsList),
    tableCode: {
      control: "select",
      options: ["devices1", "devices2"],
    },
    loadMode: {
      control: "select",
      options: ["client", "server"],
    }
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 500 équipements, que les mocks donnent pour ce lieu : de quoi voir défiler, filtrer et trier la liste.
const MANY_DEVICES = { locationId: "storybook-500-devices" };

const render: Story["render"] = (args) => ({
  components: { FSBaseDeviceOrganisationsList },
  setup() {
    return { args };
  },
  template: `
    <FSBaseDeviceOrganisationsList
      v-model:modelValue="args.modelValue"
      v-bind="args"
    />
  `,
});

// Les demandes de la liste des équipements, et celles qui la comptent.
const DEVICES_REQUEST = /\/device-organisations(\?|$)/;
const COUNT_REQUEST = /\/device-organisations\/count/;

// Par défaut, la liste charge tous ses équipements en une requête, sans `skip` ni `take` (mode front, CA-14).
export const Default: Story = {
  args: {
    modelValue: [],
    tableCode: "devices1",
    deviceOrganisationFilters: MANY_DEVICES
  },
  render,
  play: async ({ canvas }) => {
    await canvas.findByText(DEVICEORGANISATIONS[0].label, {}, { timeout: 5000 });
    await expect(requestedUrls(DEVICES_REQUEST).at(-1)).not.toMatch(/skip=|take=/);
  }
};

// Avec `loadMode="server"`, la liste demande ses équipements par blocs de 200 (`skip`, `take`) et leur nombre à part,
// une fois la configuration de la table chargée (CA-14, D37). Les deux premiers blocs partent ensemble.
export const ServerMode: Story = {
  args: {
    modelValue: [],
    tableCode: "devices2",
    loadMode: "server",
    deviceOrganisationFilters: MANY_DEVICES,
    defaultMode: "table"
  },
  render,
  play: async ({ canvas }) => {
    await canvas.findByText(DEVICEORGANISATIONS[0].label, {}, { timeout: 5000 });
    await waitFor(() => expect(requestedUrls(DEVICES_REQUEST).some(url => /skip=0&take=400/.test(url))).toBe(true), { timeout: 5000 });
    await waitFor(() => expect(requestedUrls(COUNT_REQUEST).length).toBeGreaterThan(0), { timeout: 5000 });
  }
};
