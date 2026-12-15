import { type Component, ref } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, spyOn, waitFor } from "storybook/test";

import { ServiceFactory } from "@dative-gpi/bones-ui/core";

import type { DeviceOrganisationFilters } from "@dative-gpi/foundation-core-domain/models";
import FSSimpleDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSSimpleDeviceOrganisationsList.vue";
import FSTileDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSTileDeviceOrganisationsList.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";

// Test de non-régression, hors catalogue (`!dev`). Un écran calcule souvent les filtres d'une liste à partir d'une autre
// liste d'équipements, que chaque statut reçu remplace : il donne alors un nouvel objet, de même contenu. La liste ne doit
// pas se recharger pour autant, sinon elle clignote et envoie une requête par statut reçu.
const meta: Meta = {
  title: "Tests/EqualFilters",
  tags: ["!dev", "!autodocs", "!manifest"]
};

export default meta;

type Story = StoryObj;

let get: ReturnType<typeof spyOn<typeof ServiceFactory.http, "get">>;

// Les requêtes de la liste, sans celles des images de ses équipements.
const listRequests = () => get.mock.calls.filter(([url]) => url.includes("/device-organisations"));

const reloadsOnlyForOtherFilters = (list: Component): Story => ({
  beforeEach: () => {
    get = spyOn(ServiceFactory.http, "get");
  },
  render: () => ({
    components: { FSButton, DevicesList: list },
    setup() {
      const filters = ref<DeviceOrganisationFilters>({ deviceOrganisationsIds: ["1", "2"] });
      const copyFilters = () => {
        filters.value = { deviceOrganisationsIds: [...filters.value.deviceOrganisationsIds!] };
      };
      const changeFilters = () => {
        filters.value = { deviceOrganisationsIds: ["1"] };
      };
      return { filters, copyFilters, changeFilters };
    },
    template: `
      <FSButton label="Same filters" @click="copyFilters" />
      <FSButton label="Other filters" @click="changeFilters" />
      <DevicesList :deviceOrganisationFilters="filters" />
    `
  }),
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    expect(listRequests()).toHaveLength(1);

    await userEvent.click(canvas.getByText("Same filters"));
    expect(canvas.getByText("Device 1")).toBeVisible();
    expect(listRequests()).toHaveLength(1);

    await userEvent.click(canvas.getByText("Other filters"));
    await waitFor(() => expect(listRequests()).toHaveLength(2));
    expect(await canvas.findByText("Device 1")).toBeVisible();
  }
});

export const SimpleList = reloadsOnlyForOtherFilters(FSSimpleDeviceOrganisationsList);
export const TileList = reloadsOnlyForOtherFilters(FSTileDeviceOrganisationsList);
