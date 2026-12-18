import { inject, provide, type InjectionKey } from "vue";

// Dans une liste virtuelle, les images se chargent dès que leur ligne est montée.
const EAGER_IMAGES: InjectionKey<boolean> = Symbol("fs-eager-images");

/**
 * Fait charger les images de son contenu dès leur montage, sans attendre qu'elles soient à l'écran. Une liste virtuelle
 * rend des lignes d'avance, hors de l'écran : leurs images doivent être prêtes quand elles y entrent. Ailleurs, une image
 * ne se charge que quand elle apparaît (`v-img`).
 */
export const provideEagerImages = (): void => {
  provide(EAGER_IMAGES, true);
};

/** Si les images doivent se charger dès leur montage : dans une liste virtuelle (`provideEagerImages`). */
export const useEagerImages = (): boolean => inject(EAGER_IMAGES, false);
