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

    // À l'ouverture : le premier bloc, et le total, qui donne déjà sa taille à la barre de défilement. Puis le bloc
    // suivant, en avance.
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    const firstRow = await canvas.findByText("Device 1");
    await expect(log).toHaveTextContent("GET ?skip=0&take=100&count=true: 100 rows");
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "50001");
    await expect(scrollableRows(firstRow)).toBe(50001);
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=100&take=100: 100 rows"));

    // À la fin : seuls le dernier bloc et celui d'avant sont demandés. Les lignes ont déjà leur place, et s'affichent à
    // la réponse.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await waitFor(() => expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=49900&take=100: waiting"));
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]);
    await expect(log).toHaveTextContent("GET ?skip=49800&take=100");
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // De retour en haut, les premiers blocs sont toujours là : rien n'est redemandé.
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
    // Les quatre blocs traversés, et le suivant en avance.
    await waitFor(() => expect(canvas.getByText("Requests: 5")).toBeVisible());
    await expect(canvas.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100");
  }
};

// La barre tirée à travers 500 blocs : la liste ne demande pas ceux que le défilement ne fait que traverser. Une pause
// de la machine pendant le geste peut en ajouter quelques-uns : le nombre exact est vérifié dans `serverTable.test.ts`.
export const ServerDrag: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    await canvas.findByText("Device 1");

    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
};
