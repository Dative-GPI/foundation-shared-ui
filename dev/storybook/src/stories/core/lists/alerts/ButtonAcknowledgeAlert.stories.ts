import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, screen, waitFor, within } from "storybook/test";

import { untilClickable } from "@/utils/visibility";

import FSButtonAcknowledgeAlert from "@dative-gpi/foundation-core-components/components/lists/alerts/FSButtonAcknowledgeAlert.vue";

const meta = {
  title: "Core/Components/Lists/Alerts/ButtonAcknowledgeAlert",
  component: FSButtonAcknowledgeAlert,
  tags: ["autodocs"],
  args: {
    alertId: "alert-1"
  }
} satisfies Meta<typeof FSButtonAcknowledgeAlert>;

export default meta;

type Story = StoryObj<typeof meta>;

// Le bouton de la page d'une alerte : il ouvre la confirmation (`FSDialogAcknowledgeAlert`), qui se ferme une fois l'alerte
// acquittée.
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Acknowledge" }));
    const dialog = within(await screen.findByRole("dialog"));
    await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Validate" })));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  }
};
