import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, screen, spyOn, waitFor, within } from "storybook/test";

import { requestedUrls } from "@/plugins/axiosmock";
import router from "@/plugins/router";
import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";
import { untilClickable } from "@/utils/visibility";

import { AlertStatus } from "@dative-gpi/foundation-shared-domain/enums";

import FSVirtualTable from "@dative-gpi/foundation-core-components/components/lists/FSVirtualTable.vue";
import FSBaseAlertsList from "@dative-gpi/foundation-core-components/components/lists/alerts/FSBaseAlertsList.vue";

const meta: Meta<typeof FSBaseAlertsList> = {
  title: "Core/Components/Lists/Base Lists/BaseAlertsList",
  component: FSBaseAlertsList,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSVirtualTable], FSBaseAlertsList),
    ...addComponentEmits(FSBaseAlertsList),
    tableCode: {
      control: "select",
      options: ["alerts1", "alerts2"],
    }
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const render: Story["render"] = (args) => ({
  components: { FSBaseAlertsList },
  setup() {
    return { args };
  },
  template: `
    <FSBaseAlertsList
      v-model="args.modelValue"
      v-bind="args"
    />
  `,
});

// Les alertes de la dernière journée, avec les colonnes de la maquette : les mocks en donnent une toutes les 90 minutes pour
// ce scénario, avec tous les statuts, acquittées ou non.
const LAST_DAY = {
  tableCode: "alerts2",
  hidePending: true,
  allowAcknowledge: true,
  alertFilters: { scenarioId: "storybook-400-alerts", startDate: "now - 1d", endDate: "now" }
};

// Celles de la dernière semaine, pour les stories qui n'en gardent que quelques-unes.
const LAST_WEEK = { ...LAST_DAY, alertFilters: { ...LAST_DAY.alertFilters, startDate: "now - 1w" } };

const ALERTS_REQUEST = /\/alerts(\?|$)/;

const rowsOf = (canvasElement: HTMLElement): HTMLElement[] => [...canvasElement.querySelectorAll<HTMLElement>(".fs-virtual-grid__row")];

const isMarked = (row: HTMLElement): boolean => getComputedStyle(row, "::before").width === "4px";

// Une ligne sans fond à elle a celui de la table, comme l'en-tête.
const isColored = (row: HTMLElement): boolean => {
  const header = row.closest(".fs-virtual-table")!.querySelector(".fs-virtual-grid__header")!;
  return getComputedStyle(row).backgroundColor !== getComputedStyle(header).backgroundColor;
};

// Le libellé de l'alerte, dans la colonne qui suit sa criticité.
const labelOf = (row: HTMLElement): HTMLElement => row.children[1].querySelector<HTMLElement>(".fs-text")!;

const waitForRows = (canvasElement: HTMLElement) => waitFor(() => {
  const rows = rowsOf(canvasElement);
  expect(rows.length).toBeGreaterThan(1);
  return rows;
}, { timeout: 5000 });

// Le nombre de lignes de la table, rendues ou non.
const rowCountOf = (canvasElement: HTMLElement): number => Number(canvasElement.querySelector("[aria-rowcount]")!.getAttribute("aria-rowcount"));

// Toutes les colonnes. La recherche ne lit pas ce que l'utilisateur ne voit pas : le nom de l'icône d'une alerte (« mdi »),
// ni les dates de son historique, des nombres qui commencent par 17.
export const Default: Story = {
  render,
  args: {
    tableCode: "alerts1",
    notAcknowledged: false,
    hidePending: false,
    modelValue: [],
    allowAcknowledge: true,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitForRows(canvasElement);
    await expect(canvas.queryByRole("button", { name: "Filter History" })).toBeNull();
    for (const term of ["mdi", "17"]) {
      await userEvent.type(canvas.getByRole("textbox"), term);
      await expect(await canvas.findByText("No data")).toBeVisible();
      await userEvent.clear(canvas.getByRole("textbox"));
      await waitForRows(canvasElement);
    }
  }
};

// Une alerte à acquitter est en gras, sur le fond de sa criticité, avec un trait épais à gauche et le bouton « Acknowledge »,
// quel que soit son statut ; une alerte acquittée garde le fond de la table. Celles à acquitter viennent d'abord. Pas de
// cases à cocher.
export const ToAcknowledge: Story = {
  render,
  args: LAST_DAY,
  play: async ({ canvasElement }) => {
    const rows = await waitForRows(canvasElement);

    const marks = rows.map(isMarked);
    const count = marks.filter(Boolean).length;
    await expect(count).toBeGreaterThan(1);
    await expect(count).toBeLessThan(rows.length);
    await expect(marks).toEqual(rows.map((_, index) => index < count));
    await expect(rows.map(isColored)).toEqual(marks);

    for (const [index, row] of rows.entries()) {
      await expect(within(row).queryAllByRole("button", { name: "Acknowledge" })).toHaveLength(marks[index] ? 1 : 0);
      await expect(getComputedStyle(labelOf(row)).fontWeight).toBe(marks[index] ? "700" : "500");
      await expect(within(row).getByRole("img", { name: /^(Error|Warning|Information)$/ })).toBeVisible();
    }
    // La case du bouton a la taille de son texte, et moins de marge avant elle qu'après lui.
    const button = within(rows[0]).getByRole("button", { name: "Acknowledge" });
    const [checkbox, text] = [button.querySelector(".v-icon")!, within(button).getByText("Acknowledge")];
    await expect(getComputedStyle(checkbox).fontSize).toBe(getComputedStyle(text).fontSize);
    const { left, right } = button.getBoundingClientRect();
    await expect([checkbox.getBoundingClientRect().left - left, right - text.getBoundingClientRect().right].map(Math.round)).toEqual([9, 17]);
    // Une alerte résolue peut rester à acquitter.
    await expect(rows.slice(0, count).some(row => within(row).queryByText("Resolved") != null)).toBe(true);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
  }
};

// La criticité reste en tête de la table. Le nom de l'alerte et son acquittement ne se masquent pas ; les autres colonnes, si.
export const Columns: Story = {
  render,
  args: LAST_DAY,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitForRows(canvasElement);
    const titles = () => canvas.getAllByRole("columnheader").map(header => header.getAttribute("aria-label")).filter(title => title != null);
    await expect(titles()).toEqual(["Criticity", "Type", "Date", "Device", "Status", "Acknowledged"]);
    await expect(canvas.queryByRole("button", { name: "Move Criticity" })).toBeNull();
    canvas.getByRole("button", { name: "Move Type" }).focus();
    await userEvent.keyboard("{ArrowLeft}{ArrowRight}");
    await waitFor(() => expect(titles()).toEqual(["Criticity", "Date", "Type", "Device", "Status", "Acknowledged"]));
    // La table garde l'ordre en mémoire, pour les stories suivantes aussi : la colonne revient à sa place.
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(titles()).toEqual(["Criticity", "Type", "Date", "Device", "Status", "Acknowledged"]));

    for (const [button, column, hideable] of [["Options of Type", "Type", false], ["Acknowledged", "Acknowledged", false], ["Options of Device", "Device", true]] as const) {
      await userEvent.click(canvas.getByRole("button", { name: button }));
      const menu = within(await screen.findByRole("dialog", { name: column }));
      await untilClickable(await menu.findByRole("menuitemradio", { name: "From A to Z" }));
      await expect(menu.queryAllByRole("button", { name: "Hide column" })).toHaveLength(hideable ? 1 : 0);
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog", { name: column })).toBeNull());
    }
  }
};

// Sans le droit d'acquitter, l'état remplace le bouton.
export const NotAllowed: Story = {
  render,
  args: { ...LAST_DAY, allowAcknowledge: false },
  play: async ({ canvas, canvasElement }) => {
    const [first] = await waitForRows(canvasElement);
    await expect(within(first).getByText("Not acknowledged")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Acknowledge" })).toBeNull();
  }
};

// « Acknowledge » demande une confirmation, sans ouvrir la page de l'alerte, qu'ouvre un clic ailleurs sur la ligne. L'alerte
// acquittée perd aussitôt son trait et son fond, et rejoint les autres.
export const Acknowledge: Story = {
  render,
  args: { ...LAST_DAY, itemTo: (alert) => ({ name: "Home", query: { alert: alert.id } }) },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const push = spyOn(router, "push").mockImplementation(async () => {});
    try {
      await waitForRows(canvasElement);
      const buttons = () => canvas.queryAllByRole("button", { name: "Acknowledge" });
      const count = buttons().length;

      await userEvent.click(buttons()[0]);
      const dialog = within(await screen.findByRole("dialog"));
      await untilClickable(await dialog.findByText("Do you want to acknowledge this alert?"));
      await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Cancel" })));
      await waitFor(() => expect(screen.queryByText("Do you want to acknowledge this alert?")).toBeNull());
      await expect(buttons()).toHaveLength(count);

      await userEvent.click(buttons()[0]);
      const confirmation = within(await screen.findByRole("dialog"));
      await userEvent.click(await untilClickable(await confirmation.findByRole("button", { name: "Validate" })));
      await waitFor(() => expect(buttons()).toHaveLength(count - 1), { timeout: 5000 });
      const marks = rowsOf(canvasElement).map(isMarked);
      await expect(marks.filter(Boolean)).toHaveLength(count - 1);
      await expect(rowsOf(canvasElement).map(isColored)).toEqual(marks);
      await expect(push).not.toHaveBeenCalled();

      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await userEvent.click(labelOf(rowsOf(canvasElement)[0]));
      await expect(push).toHaveBeenCalledTimes(1);
    }
    finally {
      push.mockRestore();
    }
  }
};

// La liste cherche, filtre et trie en mémoire ce qu'elle a reçu, sans nouvelle requête. Une date ne se filtre pas dans son
// en-tête : c'est la période que choisit le parent. Un nombre se cherche dans ce qui est affiché, pas dans les dates ni les codes.
export const SearchAndFilters: Story = {
  render,
  args: LAST_DAY,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitForRows(canvasElement);
    const total = rowCountOf(canvasElement);
    const requests = requestedUrls(ALERTS_REQUEST).length;
    await expect(canvas.queryByRole("button", { name: "Filter Date" })).toBeNull();

    await userEvent.type(canvas.getByRole("textbox"), "8");
    await waitFor(() => expect(rowCountOf(canvasElement)).toBeLessThan(total));
    for (const row of rowsOf(canvasElement)) {
      await expect(labelOf(row)).toHaveTextContent("Cold room temperature > 8 °C");
    }
    await userEvent.clear(canvas.getByRole("textbox"));
    await waitFor(() => expect(rowCountOf(canvasElement)).toBe(total));

    await userEvent.click(canvas.getByRole("button", { name: "Criticity" }));
    const menu = within(await screen.findByRole("dialog", { name: "Criticity" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: "Information" })));
    await waitFor(() => expect(rowCountOf(canvasElement)).toBeLessThan(total));
    for (const row of rowsOf(canvasElement)) {
      await expect(within(row).getByRole("img", { name: "Information" })).toBeVisible();
    }
    await expect(requestedUrls(ALERTS_REQUEST)).toHaveLength(requests);
  }
};

// « Not acknowledged only » : que des alertes à acquitter.
export const NotAcknowledged: Story = {
  render,
  args: { ...LAST_WEEK, notAcknowledged: true },
  play: async ({ canvasElement }) => {
    const rows = await waitForRows(canvasElement);
    await expect(rows.every(isMarked)).toBe(true);
  }
};

// Les filtres du parent vont au serveur même s'il n'utilise pas les deux cases. Ici ceux d'un widget, qui ne montre que des
// alertes à acquitter.
export const ParentFilters: Story = {
  render,
  args: {
    ...LAST_WEEK,
    hidePending: false,
    alertFilters: { ...LAST_WEEK.alertFilters, acknowledged: false, statuses: [AlertStatus.Unresolved, AlertStatus.Triggered] }
  },
  play: async ({ canvasElement }) => {
    for (const row of await waitForRows(canvasElement)) {
      await expect(isMarked(row)).toBe(true);
      await expect(within(row).getByText(/^(Unresolved|Triggered)$/)).toBeVisible();
    }
  }
};

// Pour un même filtre, celui du parent gagne : ici des alertes acquittées et en attente, malgré « Not acknowledged » et
// « Hide pending ».
export const ParentFiltersWin: Story = {
  render,
  args: {
    ...LAST_WEEK,
    notAcknowledged: true,
    hidePending: true,
    alertFilters: { ...LAST_WEEK.alertFilters, acknowledged: true, statuses: [AlertStatus.Pending] }
  },
  play: async ({ canvasElement }) => {
    for (const row of await waitForRows(canvasElement)) {
      await expect(isMarked(row)).toBe(false);
      await expect(within(row).getByText("Pending")).toBeVisible();
    }
  }
};
