import { useAnimationFrame } from "@dative-gpi/foundation-shared-components/composables/useAnimationFrame";

/**
 * Le défilement du simulateur : il va d'une ligne à une autre à vitesse constante, comme une main sur la molette ou sur
 * la barre, et toujours de la même façon.
 * @param scrollToIndex amène une ligne en haut de la table
 */
export const useSimulatedScroll = (scrollToIndex: (index: number) => void) => {
  let travel = { from: 0, to: 0, duration: 0, startedAt: 0 };

  const { start, stop } = useAnimationFrame(() => {
    const { from, to, duration, startedAt } = travel;
    const progress = Math.min(1, (performance.now() - startedAt) / duration);
    scrollToIndex(Math.round(from + (to - from) * progress));
    if (progress === 1) {
      stop();
    }
  });

  // Défile de la ligne `from` à la ligne `to` en `duration` ms.
  const scroll = (from: number, to: number, duration: number) => {
    stop();
    travel = { from, to, duration, startedAt: performance.now() };
    start();
  };

  return {
    scroll,
    stop
  };
};
