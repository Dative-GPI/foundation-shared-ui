import { expect, waitFor } from "storybook/test";

// Case à cocher d'une tuile (FSTile) : son input Vuetify est remplacé par une icône,
// elle n'a donc pas de rôle ARIA ; on la trouve par sa classe.
export const findTileCheckbox = (canvasElement: HTMLElement): Promise<HTMLElement> =>
  waitFor(() => {
    const checkbox = canvasElement.querySelector<HTMLElement>(".fs-tile .fs-checkbox");
    expect(checkbox).not.toBeNull();
    return checkbox!;
  });
