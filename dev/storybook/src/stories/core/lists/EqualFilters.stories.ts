import { type Component, ref } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, screen, spyOn, waitFor, within } from "storybook/test";

import { ServiceFactory } from "@dative-gpi/bones-ui/core";

import { MODELS } from "@/mocks";
import { requestedUrls } from "@/plugins/axiosmock";
import { untilClickable } from "@/utils/visibility";

import type { DeviceOrganisationFilters } from "@dative-gpi/foundation-core-domain/models";
import FSBaseDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSBaseDeviceOrganisationsList.vue";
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

// Le modèle que filtre la dernière demande de la liste.
const requestedModel = () => requestedUrls(/\/device-organisations(\?|$)/).at(-1)?.match(/[?&]modelsIds\[\d*\]=(\w+)/)?.[1];

// En mode serveur, l'utilisateur coche un modèle, puis le parent en choisit un autre : la liste demande celui du parent.
export const ParentChangesModels: Story = {
  render: () => ({
    components: { FSBaseDeviceOrganisationsList, FSButton },
    setup() {
      const filters = ref<DeviceOrganisationFilters>({ locationId: "storybook-500-devices" });
      const chooseModel = () => {
        filters.value = { ...filters.value, modelsIds: [MODELS[1].id] };
      };
      return { filters, chooseModel };
    },
    template: `
      <FSButton label="Choose a model" @click="chooseModel" />
      <FSBaseDeviceOrganisationsList
        tableCode="devices2"
        loadMode="server"
        :deviceOrganisationFilters="filters"
      />
    `
  }),
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1", {}, { timeout: 5000 });
    // La configuration enregistrée affiche des tuiles.
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Filter Model" }));
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: MODELS[0].label })));
    await waitFor(() => expect(requestedModel()).toBe(MODELS[0].id));
    await userEvent.keyboard("{Escape}");

    await userEvent.click(canvas.getByRole("button", { name: "Choose a model" }));
    await waitFor(() => expect(requestedModel()).toBe(MODELS[1].id));
  }
};
