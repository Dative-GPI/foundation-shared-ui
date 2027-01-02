import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, screen, waitFor, within } from "storybook/test";

import { DEVICEORGANISATIONS, MODELS } from "@/mocks";
import { requestedUrls } from "@/plugins/axiosmock";
import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";

import FSVirtualTable from "@dative-gpi/foundation-core-components/components/lists/FSVirtualTable.vue";
import FSBaseDeviceOrganisationsList from "@dative-gpi/foundation-core-components/components/lists/deviceOrganisations/FSBaseDeviceOrganisationsList.vue";
import { SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH } from "@dative-gpi/foundation-core-components/components/lists/subgroupings/subgroupingsChipGroupSize";

import { dragColumn, dropColumn } from "../../../utils/columns";
import { subgroupingChipParts } from "../../../utils/subgroupingChips";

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

// En tableau, la colonne des statuts a juste la place qu'il faut à l'équipement qui en affiche le plus sur une page (quatre
// zones, dans les mocks) : aucune cellule ne déborde, et les flèches restent en place d'une page à l'autre.
export const StatusColumn: Story = {
  args: {
    modelValue: [],
    tableCode: "devices1",
    deviceOrganisationFilters: MANY_DEVICES
  },
  render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await canvas.findByText(DEVICEORGANISATIONS[0].label, {}, { timeout: 5000 });
    // La configuration enregistrée affiche des tuiles.
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    const next = await waitFor(() => {
      const icon = canvasElement.querySelector(".fs-virtual-grid__cell .mdi-chevron-right");
      expect(icon).not.toBeNull();
      return icon!.closest("button")!;
    });
    const cell = next.closest(".fs-virtual-grid__cell")!;
    const slider = cell.querySelector(".fs-window")!;
    const statuses = () => [...cell.querySelectorAll(".fs-color-icon")].map(status => status.getBoundingClientRect()).filter(box => box.width > 0);

    const position = next.getBoundingClientRect().x;
    await userEvent.click(next);
    await waitFor(() => expect(statuses()).toHaveLength(4));
    await waitFor(() => expect(getComputedStyle(slider).overflow).toBe("visible"));
    await expect(statuses().at(-1)!.right - statuses()[0].left).toBe(slider.clientWidth);
    await expect(next.getBoundingClientRect().x).toBe(position);

    const column = [...cell.parentElement!.children].indexOf(cell);
    for (const row of canvasElement.querySelectorAll(".fs-virtual-grid__row")) {
      const rowCell = row.children[column];
      await expect(rowCell.scrollWidth).toBe(rowCell.clientWidth);
    }
  }
};

// La colonne des regroupements garde la place de ses chips (`SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH`) quand la table manque de
// largeur, et quand l'utilisateur la rétrécit.
export const SubgroupingsColumn: Story = {
  args: {
    modelValue: [],
    tableCode: "devices1",
    deviceOrganisationFilters: MANY_DEVICES
  },
  render: (args) => ({
    components: { FSBaseDeviceOrganisationsList },
    setup() {
      return { args };
    },
    template: `
      <div style="width: 860px">
        <FSBaseDeviceOrganisationsList
          v-bind="args"
        />
      </div>
    `,
  }),
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(DEVICEORGANISATIONS[0].label, {}, { timeout: 5000 });
    // La configuration enregistrée affiche des tuiles.
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    const handle = await canvas.findByRole("separator", { name: "Resize Subgroupings" });
    const expectReadableChips = async () => {
      const chips = canvas.getAllByTitle("Usage énergétique - Neige");
      for (const chip of chips) {
        await expect(chip.closest(".fs-row")!.getBoundingClientRect().width).toBeGreaterThanOrEqual(SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH);
        await expect(subgroupingChipParts(chip).overlap).toBe(false);
      }
    };

    await expectReadableChips();
    await dragColumn(userEvent, handle, -600);
    await dropColumn(userEvent);
    await expectReadableChips();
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

// En mode serveur aussi, les filtres du parent vont au serveur : sa recherche, ses modèles, les équipements déjà vus
// (`seenOnly`). Le filtre des modèles ne propose que les siens.
export const ParentFilters: Story = {
  args: {
    modelValue: [],
    tableCode: "devices2",
    loadMode: "server",
    deviceOrganisationFilters: { ...MANY_DEVICES, modelsIds: [MODELS[0].id], search: "Device 1", seenOnly: true }
  },
  render,
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(DEVICEORGANISATIONS[0].label, {}, { timeout: 5000 });
    await waitFor(() => expect(requestedUrls(COUNT_REQUEST).length).toBeGreaterThan(0), { timeout: 5000 });
    for (const request of [DEVICES_REQUEST, COUNT_REQUEST]) {
      const url = requestedUrls(request).at(-1);
      await expect(url).toMatch(/[?&]search=Device\+1(&|$)/);
      await expect(url).toMatch(/[?&]seenOnly=true(&|$)/);
      await expect(url).toMatch(new RegExp(`[?&]modelsIds\\[\\d*\\]=${MODELS[0].id}(&|$)`));
    }

    // La configuration enregistrée affiche des tuiles.
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Filter Model" }));
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    const options = await menu.findAllByRole("menuitemcheckbox");
    await expect(options.map(option => option.textContent)).toEqual([MODELS[0].label]);
  }
};
