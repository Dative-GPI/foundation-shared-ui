import { expect, waitFor } from "storybook/test";

// Case à cocher d'une tuile (FSTile) : son input Vuetify est remplacé par une icône,
// elle n'a donc pas de rôle ARIA ; on la trouve par sa classe.
export const findTileCheckbox = (canvasElement: HTMLElement): Promise<HTMLElement> =>
  waitFor(() => {
    const checkbox = canvasElement.querySelector<HTMLElement>(".fs-tile .fs-checkbox");
    expect(checkbox).not.toBeNull();
    return checkbox!;
  });

/** L'état d'une case à cocher (FSCheckbox), lu sur son icône. */
export type CheckboxState = "checked" | "indeterminate" | "unchecked";

// Case à cocher d'une ligne de table (FSVirtualTableUI), ou de son en-tête : même icône sans rôle ARIA que celle d'une
// tuile, trouvée par sa classe.
export const checkboxOf = (row: Element): HTMLElement => {
  const checkbox = row.querySelector<HTMLElement>(".fs-checkbox");
  expect(checkbox).not.toBeNull();
  return checkbox!;
};

export const checkboxState = (checkbox: Element): CheckboxState => {
  if (checkbox.classList.contains("mdi-checkbox-marked")) {
    return "checked";
  }
  return checkbox.classList.contains("mdi-minus-box") ? "indeterminate" : "unchecked";
};
