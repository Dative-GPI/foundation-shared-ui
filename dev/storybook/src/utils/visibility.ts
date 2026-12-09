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
