import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, screen, waitFor } from "storybook/test";

import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";

const meta = {
  title: "Shared/Components/Menu",
  component: FSMenu,
  tags: ["autodocs"],
  args: {
    modelValue: false
  },
  render: (args) => ({
    components: { FSMenu, FSButton, FSCard, FSText },
    setup() {
      return { args };
    },
    template: `
      <FSMenu
        :closeOnContentClick="false"
        v-bind="args"
      >
        <template #activator="{ props: activatorProps }">
          <FSButton
            label="Open"
            v-bind="activatorProps"
          />
        </template>
        <FSCard padding="16px">
          <FSText>Menu content</FSText>
        </FSCard>
      </FSMenu>
    `
  })
} satisfies Meta<typeof FSMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

// L'activateur ouvre le menu.
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
  }
};

// `lazy` : le menu n'est monté qu'à sa première ouverture (un menu fermé par ligne d'une liste ne coûte que son
// activateur). Il s'ouvre, se ferme et se rouvre comme un autre, et l'activateur dit son état.
export const Lazy: Story = {
  args: {
    lazy: true
  },
  play: async ({ canvas, userEvent }) => {
    const activator = canvas.getByRole("button", { name: "Open" });
    await expect(activator).toHaveAttribute("aria-haspopup", "menu");
    await expect(activator).toHaveAttribute("aria-expanded", "false");
    await expect(screen.queryByText("Menu content")).toBeNull();

    await userEvent.click(activator);
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
    // Monté, le menu est « possédé » par le bouton (`aria-owns`), dont le nom accessible comprend alors son contenu.
    const openedActivator = () => canvas.getByRole("button", { name: /^Open/ });
    await waitFor(() => expect(openedActivator()).toHaveAttribute("aria-expanded", "true"));

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Menu content")).not.toBeVisible());
    await userEvent.click(openedActivator());
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
  }
};

// Ouvert par `v-model`, un menu `lazy` se monte et s'affiche.
export const LazyOpenedByModel: Story = {
  args: {
    lazy: true,
    modelValue: true
  },
  play: async () => {
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
  }
};
