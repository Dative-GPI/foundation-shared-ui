import { inject, onMounted, onUnmounted, provide, ref, type ComponentPublicInstance, type InjectionKey, type Ref } from "vue";

type ElementRef = Ref<HTMLElement | ComponentPublicInstance | null>;

// Hauteur, en pixels, de ce qui reste collé en haut du parent qui défile (le titre et la barre d'outils d'une vue).
const STICKY_OFFSET: InjectionKey<Readonly<Ref<number>>> = Symbol("fs-sticky-offset");

const elementOf = (target: ElementRef): HTMLElement | null => target.value instanceof HTMLElement ? target.value : (target.value?.$el ?? null);

/**
 * Donne à son contenu la hauteur de ce qui reste collé en haut du parent qui défile : un en-tête collé du contenu se
 * place dessous. `FSFadeOut` la donne à ce qui défile en lui, une vue la hauteur de son titre.
 * @param offset la hauteur collée, en pixels
 */
export const provideStickyOffset = (offset: Readonly<Ref<number>>): void => {
  provide(STICKY_OFFSET, offset);
};

/**
 * La hauteur de ce qui reste collé en haut du parent qui défile, que donne le plus proche `FSFadeOut` ; 0 hors de tout
 * parent qui la donne.
 */
export const useStickyOffset = (): Readonly<Ref<number>> => inject(STICKY_OFFSET, ref(0), false);

/**
 * Mesure la hauteur qu'occupent des éléments collés en haut d'un parent qui défile : le bas du plus bas d'entre eux,
 * depuis le haut du parent. Un élément pas encore collé est plus bas que sa place collée, et il précède le contenu :
 * quand un en-tête du contenu l'atteint, il est déjà collé, et la mesure est juste.
 * @param scroller le parent qui défile
 * @param stickies les éléments collés, relus à chaque mesure
 */
export const useStickyHeight = (scroller: ElementRef, stickies: () => ElementRef[]) => {
  const height = ref(0);

  let resizeObserver: ResizeObserver | null = null;
  let scrollElement: HTMLElement | null = null;

  const measure = (): void => {
    const container = elementOf(scroller);
    if (!container) {
      return;
    }
    const top = container.getBoundingClientRect().top;
    const bottoms = stickies()
      .map(elementOf)
      .filter((element): element is HTMLElement => element != null)
      .map(element => element.getBoundingClientRect().bottom - top);
    height.value = Math.max(0, ...bottoms);
  };

  onMounted(() => {
    scrollElement = elementOf(scroller);
    scrollElement?.addEventListener("scroll", measure, { passive: true });
    resizeObserver = new ResizeObserver(measure);
    for (const element of [scroller, ...stickies()].map(elementOf)) {
      if (element) {
        resizeObserver.observe(element);
      }
    }
    measure();
  });

  onUnmounted(() => {
    scrollElement?.removeEventListener("scroll", measure);
    resizeObserver?.disconnect();
  });

  return {
    height
  };
};
