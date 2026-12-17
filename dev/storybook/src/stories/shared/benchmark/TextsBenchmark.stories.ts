import type { Meta, StoryObj } from "@storybook/vue3-vite";

import TextsBenchmark from "./TextsBenchmark.vue";

// Temps de montage de N composants qui affichent du texte. « Mount » les monte d'un coup et affiche la mesure. Les
// mesures complètes, deux versions comparées dans le même navigateur : dev/storybook/scripts/benchmark-texts.sh.
// Hors des tests de stories (`!test`) : monter 2 000 textes n'a pas sa place en CI.
const meta = {
  title: "Tests/Benchmark/Texts",
  component: TextsBenchmark,
  tags: ["!autodocs", "!manifest", "!test"],
  argTypes: {
    component: {
      control: "select",
      options: ["FSText", "FSSpan", "FSTextField"]
    }
  },
  args: {
    component: "FSText",
    count: 2000
  }
} satisfies Meta<typeof TextsBenchmark>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Mount: Story = {};
