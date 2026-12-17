import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, screen, waitFor, within } from "storybook/test";

import { untilClickable, verticalScroller } from "@/utils/visibility";

import { checkboxOf, checkboxState } from "../../../utils/selection";

import VirtualTableSimulator from "./examples/VirtualTableSimulator.vue";

// Pour essayer la table virtuelle à la main : des boutons jouent chaque scénario sur une vraie liste, branchée sur un
// serveur simulé, et le journal montre les requêtes reçues. Chaque scénario est aussi une story, que la CI rejoue en
// cliquant sur les mêmes boutons. Elles lisent des rôles et des textes, jamais une classe CSS : le design de la table
// peut changer sans elles. Seule exception, les cases à cocher (`checkboxOf`), que FSCheckbox ne rend pas accessibles.
const meta = {
  title: "Tests/VirtualTable/Simulator",
  component: VirtualTableSimulator,
  tags: ["!autodocs", "!manifest"]
} satisfies Meta<typeof VirtualTableSimulator>;

export default meta;

type Story = StoryObj<typeof meta>;

// Le nombre de lignes, de 40 px chacune, auquel correspond la barre de défilement (en-tête compris).
const scrollableRows = (row: Element) => Math.floor(verticalScroller(row).scrollHeight / 40);

const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));

type Canvas = Parameters<NonNullable<Story["play"]>>[0]["canvas"];
type UserEvent = Parameters<NonNullable<Story["play"]>>[0]["userEvent"];

const clickOn = (canvas: Canvas, userEvent: UserEvent, name: string) => userEvent.click(canvas.getByRole("button", { name }));

// La liste ouverte en mode serveur : les premières lignes et le total sont arrivés.
const openServerMode = async (canvas: Canvas, userEvent: UserEvent) => {
  const log = canvas.getByRole("log");
  await clickOn(canvas, userEvent, "Server mode: 50,000 devices by blocks");
  await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows"), { timeout: 5000 });
  await waitFor(() => expect(log).toHaveTextContent("GET /count: 50000"), { timeout: 5000 });
};

// La ligne des filtres est masquée à l'ouverture : son bouton, à côté de la recherche, l'affiche.
const showFilters = (canvas: Canvas, userEvent: UserEvent) => clickOn(canvas, userEvent, "Filters");

// Les équipements affichés : le numéro de chaque ligne (la première de la liste est la 1) et son libellé.
const shownDevices = (canvas: Canvas) => canvas.getAllByText(/^Device \d+$/).map(cell => ({
  row: Number(cell.closest("[role=row]")?.getAttribute("aria-rowindex")) - 1,
  label: cell.textContent?.trim() ?? ""
}));

export const Simulator: Story = {};

export const FrontMode: Story = {
  play: async ({ canvas, userEvent }) => {
    // La table attend d'abord ses réglages.
    const table = await canvas.findByRole("table");
    // La réponse n'est pas arrivée : la table se charge, elle n'annonce pas une liste vide.
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();

    // Toute la liste est là, mais seules les lignes visibles sont rendues.
    const firstRow = await canvas.findByText("Device 1");
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(table).toHaveAttribute("aria-rowcount", "2001");
    await expect(canvas.getAllByRole("row").length).toBeLessThan(60);
    await expect(scrollableRows(firstRow)).toBe(2001);

    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Une seule requête, sans bloc, quel que soit le défilement. Les modèles du filtre sont lus dans les équipements reçus :
    // la liste ne les demande pas (D23).
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
    await expect(canvas.getByRole("log")).toHaveTextContent("GET everything: 2000 rows");
    await expect(canvas.getByRole("log")).not.toHaveTextContent("GET /models");
  }
};

export const ServerMode: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");

    // À l'ouverture : les lignes visibles et les suivantes, en avance. Elles n'attendent pas le total, qui donne sa taille
    // à la barre de défilement.
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    const firstRow = await canvas.findByText("Device 1");
    await expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows");
    await expect(log).toHaveTextContent("GET /count: waiting");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "50001"));
    await expect(scrollableRows(firstRow)).toBe(50001);

    // À la fin : une seule requête, pour les dernières lignes et celles d'avant. Elles ont déjà leur place, et s'affichent
    // à la réponse.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await waitFor(() => expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=49800&take=200: waiting"));
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]);
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // De retour en haut, les premières lignes sont toujours là : rien n'est redemandé.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the first row" }));
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 4")).toBeVisible();
  }
};

// Un défilement de lecture : chaque bloc est demandé assez tôt pour que ses lignes soient là quand on les atteint.
export const ServerReading: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    await canvas.findByText("Device 1");

    await userEvent.click(canvas.getByRole("button", { name: "Scroll down 300 rows" }));
    let emptyRows = 0;
    while (!canvas.queryByText("Device 301")) {
      emptyRows += canvas.queryAllByRole("row", { busy: true }).length;
      await nextFrame();
    }
    await expect(emptyRows).toBe(0);
    // Les deux de l'ouverture et celle des modèles, puis une tous les cent lignes, en avance.
    await waitFor(() => expect(canvas.getByText("Requests: 6")).toBeVisible());
    await expect(canvas.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100");
  }
};

// La barre tirée à travers 500 blocs : la liste ne demande pas ceux que le défilement ne fait que traverser. Une pause
// de la machine pendant le geste peut en ajouter quelques-uns : le nombre exact est vérifié dans `serverTable.test.ts`.
export const ServerDrag: Story = {
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
};

// Un serveur lent, et un endroit quitté avant sa réponse : sa requête est annulée, celle de l'arrivée aboutit.
export const ServerSlow: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Slow server (3 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: waiting"));

    await clickOn(canvas, userEvent, "Go to the last row");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: cancelled"));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 8000 })).toBeVisible();
    await expect(canvas.getByText("Cancelled: 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 5")).toBeVisible();
  }
};

// Les réponses arrivent dans le désordre : chaque ligne est quand même à sa place.
export const ServerIrregular: Story = {
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Irregular server (0.1 s or 1.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });
    await waitFor(() => expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]), { timeout: 5000 });

    const shown = shownDevices(canvas);
    await expect(shown.length).toBeGreaterThan(10);
    await expect(shown.map(({ label }) => label)).toEqual(shown.map(({ row }) => `Device ${row}`));
  }
};

// Le serveur tombe en panne : les lignes gardent leur place, sans demande en boucle. De retour, il est redemandé.
export const ServerDown: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Server down");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: failed"), { timeout: 5000 });
    await expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0);
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // Celles déjà reçues s'affichent toujours.
    await clickOn(canvas, userEvent, "Go to the first row");
    await expect(await canvas.findByText("Device 1")).toBeVisible();

    await clickOn(canvas, userEvent, "Normal server (0.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
  }
};

// Des équipements s'ajoutent en tête de la liste pendant qu'on la lit : le bloc suivant répète des lignes déjà reçues.
// Chacune n'est affichée qu'une fois, et la lecture continue sans trou.
export const ServerListChanges: Story = {
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Add 5 devices at the top");
    await clickOn(canvas, userEvent, "Scroll down 300 rows");

    // Image par image, chaque ligne affiche l'équipement de son rang : une ligne répétée ou sautée décalerait toutes les
    // suivantes.
    const misplacedRows = () => shownDevices(canvas).filter(({ row, label }) => label !== `Device ${row}`);
    const misplaced: ReturnType<typeof shownDevices> = [];
    while (!canvas.queryByText("Device 301")) {
      misplaced.push(...misplacedRows());
      await nextFrame();
    }
    await expect([...misplaced, ...misplacedRows()]).toEqual([]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "49996");
  }
};

// Une liste vide : la table attend la réponse pour le dire.
export const ServerEmpty: Story = {
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(await canvas.findByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
};

// La recherche, le tri et les filtres se jouent avec les commandes de la table elle-même, comme le ferait l'utilisateur.

// En mode front, la liste cherche, trie et filtre en mémoire : aucune requête de plus. La recherche porte sur les colonnes
// de la table, et ramène en haut. Les valeurs d'un filtre sans `fixedFilters` sont lues dans les équipements.
export const FrontSearchSortAndFilters: Story = {
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await canvas.findByText("Device 2000");

    // « Device 12 », de 120 à 129 et de 1200 à 1299.
    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "112"));
    await expect(await canvas.findByText("Device 12")).toBeVisible();

    // Décroissant, dans l'ordre naturel : 1299 avant 129.
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1298", "Device 1297"]));

    await showFilters(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Manufacturer: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "DCorp" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "40"));
    await expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1296", "Device 1293"]);

    // Le filtre des modèles propose ceux des équipements reçus, sans requête de plus (D23).
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await expect(await screen.findByRole("button", { name: "Model 1" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "Model 2" })).toBeVisible();
    await userEvent.keyboard("{Escape}");

    // Les équipements, chargés à l'ouverture : rien d'autre.
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
};

// En mode serveur, une recherche part quand la frappe marque une pause. La liste demande les premières lignes et leur
// nombre, avec la recherche, et garde l'ancienne liste jusqu'à leur arrivée ; la table revient en haut et annonce le
// nombre de lignes trouvées (CA-7, CA-8).
export const ServerSearch: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

    // Pendant la frappe, rien ne part : la table revient en haut de la liste d'avant, qui ne charge rien.
    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(log).not.toHaveTextContent("search=");

    // La recherche part : la liste d'avant reste affichée, et la table est en chargement jusqu'aux premières lignes trouvées.
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"), { timeout: 5000 });
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.getByText("Device 1")).toBeVisible();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
    await expect(table).toHaveAttribute("aria-busy", "false");
    const firstRow = await canvas.findByText("Device 12");
    await expect(firstRow).toBeVisible();
    await expect(scrollableRows(firstRow)).toBe(1112);
    // Une seule recherche pour toute la frappe : ses lignes et leur nombre.
    await expect(log.textContent?.match(/search=/g)).toHaveLength(2);
  }
};

// Une recherche sans résultat : « No data », mais seulement quand la réponse est arrivée.
export const ServerSearchWithoutResult: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);

    await userEvent.type(canvas.getByRole("textbox"), "Pump");
    await expect(canvas.queryByText("No data")).toBeNull();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("No data")).toBeVisible();
  }
};

// Un tri ou un filtre part tout de suite. Le tri ne change pas le nombre de lignes : seul le filtre le redemande. Les
// valeurs du filtre des modèles viennent de la liste, qui les a chargées à part, et l'API reçoit les modèles gardés
// (CA-7).
export const ServerSortAndFilters: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "descending");
    await expect(log.textContent?.match(/GET \/count/g)).toHaveLength(1);

    await showFilters(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Model 1" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(log).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "25001"));
    await expect(await canvas.findByText("Device 49999")).toBeVisible();
  }
};

// Sur un serveur lent, le nombre de lignes de la liste précédente arrive après le début de la recherche : il est ignoré
// (CA-7).
export const ServerIgnoresFormerResponses: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Slow server (3 s)" }));
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    // La recherche part pendant que les premières lignes et le total de l'ouverture sont en route.
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: waiting"), { timeout: 5000 });
    const table = canvas.getByRole("table");

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 50000"), { timeout: 8000 });
    await expect(table).not.toHaveAttribute("aria-rowcount", "50001");

    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 12000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
  }
};

// La case « Tout sélectionner » de l'en-tête.
const selectAllCheckbox = (canvas: Canvas) => checkboxOf(canvas.getAllByRole("columnheader")[0]);

// « Tout sélectionner » jusqu'à 500 lignes, après recherche et filtres (CA-16). En mode front, la liste a toutes les lignes.
export const FrontSelectAll: Story = {
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await userEvent.hover(selectAllCheckbox(canvas));
    await waitFor(() => expect(screen.getByText("Select all is limited to 500 elements")).toBeVisible());

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "112"));
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(await canvas.findByText("Selected: 111")).toBeVisible();
    await expect(canvas.getByText("All elements selected")).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");
  }
};

// En mode serveur, la liste demande d'abord les lignes qui lui manquent, en une requête, puis les sélectionne toutes
// (CA-16).
export const ServerSelectAll: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await userEvent.click(selectAllCheckbox(canvas));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Selected: 300")).toBeVisible();
    await expect(canvas.getByText("All elements selected")).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");

    // Avec 50 000 lignes, la case ne fait rien.
    await openServerMode(canvas, userEvent);
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
};

// Un équipement renommé, puis un autre retiré, pendant qu'on regarde le milieu de la liste : la table suit les
// notifications, sans revenir en haut ni perdre la sélection, et sans rien redemander au serveur (CA-11).
export const FrontNotifications: Story = {
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    const selectedRow = (await canvas.findByText("Device 1003")).closest("[role=row]")!;
    await userEvent.click(checkboxOf(selectedRow));
    await expect(canvas.getByText("Selected: 1")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Rename the middle row" }));
    await expect(await canvas.findByText("Device 1001 (renamed)")).toBeVisible();
    await expect(canvas.getByText("Notification: Device 1001 renamed")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove the row after the middle" }));
    await waitFor(() => expect(canvas.queryByText("Device 1002")).toBeNull());
    await expect(canvas.getByText("Notification: Device 1002 removed")).toBeVisible();

    await expect(canvas.queryByText("Device 1")).toBeNull();
    await expect(canvas.getByText("Device 1001 (renamed)")).toBeVisible();
    await expect(checkboxState(checkboxOf(canvas.getByText("Device 1003").closest("[role=row]")!))).toBe("checked");
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
};

// La même chose en mode serveur : chaque bloc suit les notifications de son instance de `getMany`, sans requête. La table
// compte une ligne de moins, puis une de plus avec l'équipement créé (CA-22).
export const ServerNotifications: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    const selectedRow = (await canvas.findByText("Device 153", {}, { timeout: 5000 })).closest("[role=row]")!;
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await userEvent.click(checkboxOf(selectedRow));
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent;

    await userEvent.click(canvas.getByRole("button", { name: "Rename the middle row" }));
    await expect(await canvas.findByText("Device 151 (renamed)")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove the row after the middle" }));
    await waitFor(() => expect(canvas.queryByText("Device 152")).toBeNull());
    await expect(canvas.getByText("Notification: Device 152 removed")).toBeVisible();
    // 299 équipements, et l'en-tête : la table du mode serveur est une autre que celle de l'ouverture.
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "300");

    // Un équipement créé apparaît une fois, rangé parmi les lignes reçues.
    await userEvent.click(canvas.getByRole("button", { name: "Create a device" }));
    await expect(canvas.getByText("Notification: New device 1 created")).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "301"));

    await expect(canvas.queryByText("Device 1")).toBeNull();
    await expect(checkboxState(checkboxOf(canvas.getByText("Device 153").closest("[role=row]")!))).toBe("checked");
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    await expect(canvas.getByText(/^Requests: /)).toHaveTextContent(requests!);
  }
};

// Les colonnes de la table, dans l'ordre affiché.
const columnNames = (canvas: Canvas) => canvas.getAllByRole("columnheader").slice(1).map(header => header.textContent?.trim());

const columnHeader = (canvas: Canvas, name: string) => canvas.getAllByRole("columnheader").find(header => header.textContent?.trim() === name)!;

// Le menu d'une colonne, dans son en-tête : la masquer, ou la déplacer d'un cran.
const onColumn = async (canvas: Canvas, userEvent: UserEvent, name: string, action: string) => {
  await userEvent.click(within(columnHeader(canvas, name)).getByRole("button", { name: "Options for this column" }));
  await userEvent.click(await untilClickable(await screen.findByRole("button", { name: action })));
};

// L'utilisateur masque une colonne, en déplace une autre et trie la liste. En revenant, il retrouve sa table telle qu'il
// l'a laissée, et la liste du mode serveur demande ses premières lignes avec le tri enregistré (CA-12, D37).
export const SavedColumns: Story = {
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(columnNames(canvas)).toEqual(["Label", "Code", "Model", "Manufacturer"]);

    await onColumn(canvas, userEvent, "Code", "Hide column");
    await waitFor(() => expect(columnNames(canvas)).toEqual(["Label", "Model", "Manufacturer"]));
    await onColumn(canvas, userEvent, "Manufacturer", "Move to the left");
    await waitFor(() => expect(columnNames(canvas)).toEqual(["Label", "Manufacturer", "Model"]));
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await expect(await canvas.findByText("Device 2000")).toBeVisible();

    await clickOn(canvas, userEvent, "Leave the list and come back");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(columnNames(canvas)).toEqual(["Label", "Manufacturer", "Model"]);
    await expect(columnHeader(canvas, "Label")).toHaveAttribute("aria-sort", "descending");

    // La colonne masquée se réaffiche depuis son bouton.
    await clickOn(canvas, userEvent, "1 hidden column(s)");
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Code" })));
    await waitFor(() => expect(columnNames(canvas)).toContain("Code"));

    // Le mode serveur attend les réglages : sa première demande porte déjà le tri.
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(log).not.toHaveTextContent("GET ?skip=0&take=200");
    await expect(await canvas.findByText("Device 300")).toBeVisible();
  }
};

// Masquer une colonne remet son filtre à zéro : on ne filtre pas sur ce qu'on ne voit pas.
export const HiddenColumnFilter: Story = {
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await showFilters(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Manufacturer: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "DCorp" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(table).not.toHaveAttribute("aria-rowcount", "2001"));

    await onColumn(canvas, userEvent, "Manufacturer", "Hide column");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "2001"));
    await expect(canvas.queryByRole("button", { name: /^Manufacturer:/ })).toBeNull();

    // Les filtres se masquent avec leur bouton.
    await expect(canvas.getByRole("button", { name: /^Model:/ })).toBeVisible();
    await showFilters(canvas, userEvent);
    await expect(canvas.queryByRole("button", { name: /^Model:/ })).toBeNull();
  }
};

// Les lignes de la grille, en-tête exclu, lues par leur première colonne de données : le libellé d'un équipement, ou
// celui du groupe pour un séparateur.
const firstCells = (canvas: Canvas) => canvas.getAllByRole("row").slice(1).map(row => row.querySelectorAll("[role=cell]")[1]?.textContent?.trim());

// Groupée par modèle, la liste trie d'abord par groupe ; la table sépare les groupes, et la case d'un séparateur
// sélectionne tout le groupe (CA-17, Q21).
export const FrontGroups: Story = {
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await clickOn(canvas, userEvent, "Group by model");
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1", "Device 3"]));
    // Deux séparateurs de plus, et l'en-tête.
    await expect(table).toHaveAttribute("aria-rowcount", "2003");

    // Le tri de l'utilisateur s'applique dans chaque groupe.
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1999", "Device 1997"]));

    await userEvent.click(checkboxOf(canvas.getAllByRole("row")[1]));
    await expect(await canvas.findByText("Selected: 1000")).toBeVisible();

    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 2")).toBeVisible();
    await expect(firstCells(canvas)).toContain("Device 2");
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
};

// En mode serveur, le serveur trie par groupe, puis par la colonne choisie (D36). La table découvre les groupes avec
// les blocs, et les séparateurs n'ont pas de case : la liste n'a pas toutes leurs lignes (CA-17, Q21).
export const ServerGroups: Story = {
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await clickOn(canvas, userEvent, "Group by model");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortDesc[0]=false&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1", "Device 3"]));
    await expect(canvas.getAllByRole("row")[1].querySelector(".fs-checkbox")).toBeNull();

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortBy[1]=label&sortDesc[0]=false&sortDesc[1]=false&skip=0&take=200: 200 rows"), { timeout: 5000 });

    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 300", {}, { timeout: 5000 })).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "303"));
  }
};

// Les tuiles, dans les deux modes : seules les tuiles visibles sont rendues, et le mode serveur les charge au défilement.
export const Tiles: Story = {
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await clickOn(canvas, userEvent, "Tiles");
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Le mode est enregistré : la liste du mode serveur s'ouvre en tuiles.
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await expect(await canvas.findByText("Device 1", {}, { timeout: 5000 })).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
    await expect(log).toHaveTextContent(/GET \?skip=24\d+&take=\d+: \d+ rows/);
  }
};

