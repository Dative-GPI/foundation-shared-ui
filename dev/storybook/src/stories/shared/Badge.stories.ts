import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import FSBadge from "@dative-gpi/foundation-shared-components/components/FSBadge.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";

const meta = {
  title: "Shared/Components/Badge",
  component: FSBadge,
  tags: ["autodocs"],
  render: (args) => ({
    components: { FSBadge, FSIcon },
    setup() {
      return { args };
    },
    template: `
      <FSBadge v-bind="args">
        <FSIcon size="l">mdi-wifi</FSIcon>
      </FSBadge>
    `
  })
} satisfies Meta<typeof FSBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

// Un texte au coin haut droit de son contenu : un nombre d'alertes.
export const Default: Story = {
  args: {
    content: "3"
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("3");
  }
};

// Un point seul, qui signale que quelque chose s'applique : une colonne de table triée ou filtrée.
export const Dot: Story = {
  args: {
    dot: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("");
  }
};

// Sans texte ni point, le contenu seul.
export const Hidden: Story = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("status")).toBeNull();
  }
};
