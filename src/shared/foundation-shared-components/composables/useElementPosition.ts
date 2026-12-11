import { onMounted, onUnmounted, ref, type ComponentPublicInstance, type Ref } from "vue";

/**
 * Position, taille et défilement d'un élément, et sa fenêtre visible : la partie de l'élément que laissent voir les
 * parents qui défilent (trouvés par `selectors`) et la fenêtre du navigateur.
 * @param root l'élément observé, ou le composant dont la racine l'est
 * @param selectors les sélecteurs CSS des parents qui défilent
 */
export const useElementPosition = (root: Ref<HTMLElement | ComponentPublicInstance | null>, selectors: string[] = [".fs-fade-out"]) => {
  const width = ref(0);
  const height = ref(0);
  const top = ref(0);
  const left = ref(0);
  const scrollTop = ref(0);
  const scrollLeft = ref(0);
  const scrollWidth = ref(0);
  const scrollHeight = ref(0);
  const clientWidth = ref(0);
  const clientHeight = ref(0);

  // Fenêtre visible (intersection avec parents scrollables + viewport)
  const viewportTop = ref(0);
  const viewportBottom = ref(0);
  const viewportHeight = ref(0);
  const viewportLeft = ref(0);
  const viewportRight = ref(0);
  const viewportWidth = ref(0);

  let intersectionObserver: IntersectionObserver | null = null;
  let resizeObserver: ResizeObserver | null = null;
  let parents: Element[] = [];

  const rootElement = (): HTMLElement | null => root.value instanceof HTMLElement ? root.value : (root.value?.$el ?? null);

  // À appeler dans v-resize
  const refresh = () => {
    const el = rootElement();
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    width.value = rect.width;
    height.value = rect.height;
    top.value = rect.top;
    left.value = rect.left;
    clientWidth.value = el.clientWidth;
    clientHeight.value = el.clientHeight;
    scrollWidth.value = el.scrollWidth;
    scrollHeight.value = el.scrollHeight;

    // Calcul de la fenêtre visible
    let absTop = rect.top;
    let absBottom = rect.bottom;
    let absLeft = rect.left;
    let absRight = rect.right;

    for (const parent of parents) {
      const parentRect = parent.getBoundingClientRect();
      absTop = Math.max(absTop, parentRect.top);
      absBottom = Math.min(absBottom, parentRect.bottom);
      absLeft = Math.max(absLeft, parentRect.left);
      absRight = Math.min(absRight, parentRect.right);
    }
    
    absTop = Math.max(absTop, 0);
    absBottom = Math.min(absBottom, window.innerHeight);
    absLeft = Math.max(absLeft, 0);
    absRight = Math.min(absRight, window.innerWidth);

    viewportTop.value = absTop;
    viewportBottom.value = absBottom;
    viewportHeight.value = absBottom - absTop;
    viewportLeft.value = absLeft;
    viewportRight.value = absRight;
    viewportWidth.value = absRight - absLeft;
  };

  // À utiliser dans @scroll
  const onScroll = (event: Event) => {
    const target = event.target as HTMLElement;
    scrollTop.value = target.scrollTop;
    scrollLeft.value = target.scrollLeft;
  };

  onMounted(() => {
    const element = rootElement();
    if (!element) {
      return;
    }
    // Recherche des parents scrollables via selectors
    parents = [];
    for (const selector of selectors) {
      let node = element.closest(selector);
      while (node) {
        if (!parents.includes(node)) {
          parents.push(node);
        }
        node = node.parentElement?.closest(selector) ?? null;
      }
    }
    // IntersectionObserver pour callback sur visibilité
    intersectionObserver = new IntersectionObserver(refresh, { root: null, threshold: Array.from({ length: 10 }, (_, i) => i / 10) });
    intersectionObserver.observe(element);
    // L'élément peut bouger sans scroll ni changement de visibilité suffisant pour l'IntersectionObserver
    // (un bloc masqué au-dessus de lui) : un de ses ancêtres change alors de taille.
    resizeObserver = new ResizeObserver(refresh);
    for (let node = element.parentElement; node; node = node.parentElement) {
      resizeObserver.observe(node);
    }
    // Scroll listeners
    document.addEventListener("scroll", refresh);
    for (const node of parents) {
      node.addEventListener("scroll", refresh);
    }
  });

  onUnmounted(() => {
    if (intersectionObserver) {
      intersectionObserver.disconnect();
    }
    if (resizeObserver) {
      resizeObserver.disconnect();
    }
    for (const node of parents) {
      node.removeEventListener("scroll", refresh);
    }
    document.removeEventListener("scroll", refresh);
    parents = [];
  });

  return {
    width,
    height,
    top,
    left,
    scrollTop,
    scrollLeft,
    scrollWidth,
    scrollHeight,
    clientWidth,
    clientHeight,
    viewportTop,
    viewportBottom,
    viewportHeight,
    viewportLeft,
    viewportRight,
    viewportWidth,
    refresh,
    onScroll
  };
};
