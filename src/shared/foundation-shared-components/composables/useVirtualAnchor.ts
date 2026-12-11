import { computed, nextTick, ref } from "vue";

import { sizeToVar } from "@dative-gpi/foundation-shared-components/utils";

export interface VirtualScrollOptions {
  /** Où amener l'item dans la zone visible, comme pour `scrollIntoView` (défaut `"start"`). */
  align: ScrollLogicalPosition;
  /** Défilement animé (défaut `false`). */
  smooth: boolean;
}

/** Emplacement d'un item dans le conteneur d'une liste virtuelle. */
export interface VirtualAnchorBox {
  x: number;
  y: number;
  width: number | string;
  height: number | string;
  /** Espace laissé au-dessus de l'item quand il est amené en haut (l'en-tête de `FSVirtualGrid`). */
  scrollMarginTop: number;
}

/**
 * Défilement jusqu'à un item d'une liste virtuelle, même s'il n'est pas rendu : une ancre invisible prend sa place,
 * et `scrollIntoView` fait défiler tous les conteneurs qui l'englobent (FSFadeOut imbriqués, page).
 * `direction` est l'axe de la liste : l'item y est placé selon `align`, l'autre axe ne défile que si l'item en sort.
 */
export const useVirtualAnchor = (direction: "vertical" | "horizontal") => {
  const anchor = ref<HTMLElement | null>(null);
  const anchorBox = ref<VirtualAnchorBox | null>(null);

  const anchorStyle = computed((): { [key: string]: string } => {
    if (!anchorBox.value) {
      return {};
    }
    return {
      "--fs-virtual-anchor-left": sizeToVar(anchorBox.value.x),
      "--fs-virtual-anchor-top": sizeToVar(anchorBox.value.y),
      "--fs-virtual-anchor-width": sizeToVar(anchorBox.value.width),
      "--fs-virtual-anchor-height": sizeToVar(anchorBox.value.height),
      "--fs-virtual-anchor-scroll-margin-top": sizeToVar(anchorBox.value.scrollMarginTop)
    };
  });

  const scrollToBox = async (box: VirtualAnchorBox, options: Partial<VirtualScrollOptions>): Promise<void> => {
    anchorBox.value = box;
    await nextTick();
    const align = options.align ?? "start";
    anchor.value?.scrollIntoView({
      behavior: options.smooth ? "smooth" : "auto",
      block: direction === "vertical" ? align : "nearest",
      inline: direction === "horizontal" ? align : "nearest"
    });
  };

  return {
    anchor,
    anchorBox,
    anchorStyle,
    scrollToBox
  };
};
