import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, screen, waitFor, within } from "storybook/test";

import { untilClickable } from "@/utils/visibility";

import FSDialogAcknowledgeAlert from "@dative-gpi/foundation-core-components/components/lists/alerts/FSDialogAcknowledgeAlert.vue";

const meta = {
  title: "Core/Components/Lists/Alerts/DialogAcknowledgeAlert",
  component: FSDialogAcknowledgeAlert,
  tags: ["autodocs"],
  args: {
    alertId: "alert-2",
    modelValue: true,
    "onUpdate:modelValue": fn()
  }
} satisfies Meta<typeof FSDialogAcknowledgeAlert>;

export default meta;

type Story = StoryObj<typeof meta>;

// La confirmation seule : une liste n'en a qu'une, pour l'alerte de la ligne choisie. Elle se ferme quand l'API a répondu.
export const Default: Story = {
  play: async ({ args, userEvent }) => {
    const dialog = within(await screen.findByRole("dialog"));
    await expect(await untilClickable(await dialog.findByText("Do you want to acknowledge this alert?"))).toBeVisible();
    await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Validate" })));
    await waitFor(() => expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(false);
  }
};

// L'API refuse (ici, l'alerte n'existe plus) : le message s'affiche, et la confirmation reste ouverte.
export const Refused: Story = {
  tags: ["!autodocs"],
  args: {
    alertId: "removed-alert"
  },
  play: async ({ args, userEvent }) => {
    const dialog = within(await screen.findByRole("dialog"));
    await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Validate" })));
    await expect(await dialog.findByText("Entity not found")).toBeVisible();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
};
