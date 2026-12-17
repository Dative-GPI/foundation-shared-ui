import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { verticalScroller } from "@/utils/visibility";

import VirtualTableSimulator from "./examples/VirtualTableSimulator.vue";

// Pour essayer la table virtuelle à la main : des boutons jouent chaque scénario sur une vraie liste, branchée sur un
// serveur simulé, et le journal montre les requêtes reçues. Chaque scénario est aussi une story, que la CI rejoue en
// cliquant sur les mêmes boutons. Elles lisent des rôles et des textes, jamais une classe CSS : le design de la table
// peut changer sans elles.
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

// Les équipements affichés : le numéro de chaque ligne (la première de la liste est la 1) et son libellé.
const shownDevices = (canvas: Canvas) => canvas.getAllByText(/^Device \d+$/).map(cell => ({
  row: Number(cell.closest("[role=row]")?.getAttribute("aria-rowindex")) - 1,
  label: cell.textContent?.trim() ?? ""
}));

export const Simulator: Story = {};

export const FrontMode: Story = {
  play: async ({ canvas, userEvent }) => {
    const table = canvas.getByRole("table");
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

    // Une seule requête, sans bloc, quel que soit le défilement.
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
    await expect(canvas.getByRole("log")).toHaveTextContent("GET everything: 2000 rows");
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
    await expect(canvas.getByText("Requests: 3")).toBeVisible();

    // De retour en haut, les premières lignes sont toujours là : rien n'est redemandé.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the first row" }));
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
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
    // Les deux de l'ouverture, puis une tous les cent lignes, en avance.
    await waitFor(() => expect(canvas.getByText("Requests: 5")).toBeVisible());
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
    await expect(canvas.getByText("Requests: 4")).toBeVisible();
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
    await expect(canvas.getByText("Requests: 3")).toBeVisible();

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
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 2")).toBeVisible();
  }
};
