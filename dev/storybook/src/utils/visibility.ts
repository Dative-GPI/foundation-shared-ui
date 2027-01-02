import { expect, waitFor } from "storybook/test";

/**
 * L'élément est entièrement dans la partie visible de `container`, elle-même limitée à l'écran (à 1 px près) :
 * pour vérifier dans une `play` qu'un défilement a amené un élément sous les yeux de l'utilisateur.
 */
export const isInVisibleArea = (element: Element, container: Element): boolean => {
  const box = element.getBoundingClientRect();
  const area = container.getBoundingClientRect();
  return box.top >= Math.max(area.top, 0) - 1
    && box.bottom <= Math.min(area.bottom, window.innerHeight) + 1
    && box.left >= Math.max(area.left, 0) - 1
    && box.right <= Math.min(area.right, window.innerWidth) + 1;
};

/**
 * Les items rendus d'une liste virtuelle descendent jusqu'au bas de sa partie visible à l'écran :
 * rien ne manque en bas après un déplacement de la liste (blocs masqués au-dessus d'elle).
 */
export const rendersDownToVisibleBottom = (list: Element, items: Element[]): boolean => {
  const area = list.getBoundingClientRect();
  const visibleTop = Math.max(area.top, 0);
  const visibleBottom = Math.min(area.bottom, window.innerHeight);
  if (visibleBottom <= visibleTop) {
    return true;
  }
  return items.some(item => item.getBoundingClientRect().bottom >= visibleBottom - 1);
};

/** Le conteneur qui fait défiler `element` de haut en bas : le plus proche parent plus petit que son contenu. */
export const verticalScroller = (element: Element): Element => {
  let scroller = element.parentElement;
  while (scroller && !(["auto", "scroll"].includes(getComputedStyle(scroller).overflowY) && scroller.scrollHeight > scroller.clientHeight)) {
    scroller = scroller.parentElement;
  }
  return scroller ?? document.documentElement;
};

/**
 * Attend que `element` accepte les clics, puis le rend : un menu de Vuetify les ignore (`pointer-events: none`) pendant
 * son animation d'ouverture, et `userEvent.click` refuse alors de cliquer.
 */
export const untilClickable = async <T extends Element>(element: T): Promise<T> => {
  await waitFor(() => expect(getComputedStyle(element).pointerEvents).not.toBe("none"));
  return element;
};

// L'en-tête d'une grille est au premier plan en son milieu : rien (le titre collé d'une vue) ne le recouvre.
export const isHeaderShown = (grid: Element): boolean => {
  const header = grid.querySelector(".fs-virtual-grid__header");
  if (!header) {
    return false;
  }
  const rect = header.getBoundingClientRect();
  const shown = document.elementFromPoint(rect.left + 30, rect.top + rect.height / 2);
  return shown != null && header.contains(shown);
};
