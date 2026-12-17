import type { Meta, StoryObj } from "@storybook/vue3-vite";

import VirtualsBenchmark from "./VirtualsBenchmark.vue";

// Stress tests des composants virtuals face aux bibliothèques open source (virtua, TanStack Virtual,
// vue-virtual-scroller), à Vuetify et à un rendu complet (`v-for`). « Mount » monte la liste et affiche le temps
// jusqu'à la première image remplie. Les mesures complètes : dev/storybook/scripts/benchmark-virtuals.sh.
// Hors des tests de stories (`!test`) : un rendu complet de 10 000 lignes n'a pas sa place en CI.
const meta = {
  title: "Tests/Virtuals/Benchmark",
  component: VirtualsBenchmark,
  tags: ["!autodocs", "!manifest", "!test"],
  argTypes: {
    implementation: {
      control: "select",
      options: ["fs-virtual", "virtua", "tanstack", "vue-virtual-scroller", "vuetify", "fs-data-table", "v-for"]
    },
    kind: {
      control: "select",
      options: ["list", "grid", "wrap", "table"]
    }
  },
  args: {
    kind: "list",
    implementation: "fs-virtual",
    count: 100000,
    pageMode: false,
    variable: false
  }
} satisfies Meta<typeof VirtualsBenchmark>;

export default meta;

type Story = StoryObj<typeof meta>;

export const List: Story = {};

export const ListInPage: Story = {
  args: { pageMode: true }
};

export const ListVariableHeights: Story = {
  args: { variable: true }
};

export const Grid: Story = {
  args: { kind: "grid", count: 10000 }
};

export const GridInPage: Story = {
  args: { kind: "grid", count: 10000, pageMode: true }
};

export const Wrap: Story = {
  args: { kind: "wrap" }
};

// Une table en mode front, 2 000 lignes de 30 colonnes : le banc tape une recherche lettre par lettre (CA-3).
export const TableSearch: Story = {
  args: { kind: "table", count: 2000 }
};
