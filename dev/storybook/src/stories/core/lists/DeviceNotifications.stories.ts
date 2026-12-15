import type { Component } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { EventQueue } from "@dative-gpi/bones-ui/core";

import { DeviceOrganisationDetails, DeviceStatusDetails } from "@dative-gpi/foundation-core-domain/models";
import FSBaseDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSBaseDeviceOrganisationsList.vue";
import FSTileDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSTileDeviceOrganisationsList.vue";
import FSBaseDevicesExplorer from "@dative-gpi/foundation-core-components/components/explorers/FSBaseDevicesExplorer.vue";

import { DEVICEORGANISATIONS } from "@/mocks";

// Test de non-régression, hors catalogue (`!dev`) : une liste affiche un statut reçu, y compris pour un équipement
// modifié depuis son chargement. Les notifications passent par la file d'événements de Bones, comme celles du hub.
const meta: Meta = {
  title: "Tests/DeviceNotifications",
  tags: ["!dev", "!autodocs", "!manifest"]
};

export default meta;

type Story = StoryObj;

const DEVICE = DEVICEORGANISATIONS[0];

const notifyUpdate = (entity: string, payload: object) => EventQueue.instance.publish(`entity.${entity}`, { action: "update", payload });

const showsReceivedStatus = (list: Component, props: Record<string, unknown> = {}): Story => ({
  render: () => ({
    components: { DevicesList: list },
    setup() {
      return { listProps: props };
    },
    template: `<DevicesList v-bind="listProps" />`
  }),
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText(DEVICE.label);

    notifyUpdate("deviceorganisation", new DeviceOrganisationDetails({ ...DEVICE, label: "Renamed device" }));
    await canvas.findByText("Renamed device");
    expect(canvasElement.querySelector(".mdi-fire")).toBeNull();

    const [status] = DEVICE.status.statuses;
    notifyUpdate("devicestatus", new DeviceStatusDetails({
      id: DEVICE.status.id,
      statuses: [{ ...status, statusGroups: [{ ...status.statusGroups[0], icon: "mdi-fire" }] }]
    }));
    await waitFor(() => expect(canvasElement.querySelector(".mdi-fire")).not.toBeNull());
    expect(canvas.getByText("Renamed device")).toBeVisible();
  }
});

export const BaseList = showsReceivedStatus(FSBaseDeviceOrganisationsList, { tableCode: "devices1" });
export const TileList = showsReceivedStatus(FSTileDeviceOrganisationsList);
export const Explorer = showsReceivedStatus(FSBaseDevicesExplorer, { tableCode: "devicesExplorer1" });
