import type { userEvent as storybookUserEvent } from "storybook/test";

type UserEvent = ReturnType<typeof storybookUserEvent.setup>;

/** Les largeurs des colonnes à l'écran, en px, lues sur l'en-tête. */
export const shownColumnWidths = (canvas: { getAllByRole: (role: string) => HTMLElement[] }): number[] =>
  canvas.getAllByRole("columnheader").map(header => Math.round(header.getBoundingClientRect().width));

/** Attrape la poignée d'une colonne à la souris et la tire de `by` px, sans la lâcher (`dropColumn`). */
export const dragColumn = async (userEvent: UserEvent, handle: Element, by: number): Promise<void> => {
  const { left, top, width } = handle.getBoundingClientRect();
  const clientX = left + width / 2;
  await userEvent.pointer([
    { keys: "[MouseLeft>]", target: handle, coords: { clientX, clientY: top } },
    { target: handle, coords: { clientX: clientX + by, clientY: top } }
  ]);
};

/** Lâche la colonne que `dragColumn` tient. */
export const dropColumn = async (userEvent: UserEvent): Promise<void> => {
  await userEvent.pointer({ keys: "[/MouseLeft]" });
};
