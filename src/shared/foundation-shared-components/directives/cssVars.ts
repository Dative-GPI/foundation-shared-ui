import { watch, type Directive, type WatchHandle } from "vue";

/** Variables CSS à poser sur un élément ; `null` la retire. */
export type CssVars = Record<`--${string}`, string | null>;

// Pour chaque élément : l'effet qui écrit ses variables, et les noms qu'il a écrits.
const handles = new WeakMap<HTMLElement, WatchHandle>();
const writtenNames = new WeakMap<HTMLElement, string[]>();

const bind = (element: HTMLElement, getter: () => CssVars): void => {
  handles.get(element)?.stop();
  handles.set(element, watch(getter, (vars) => {
    for (const name of writtenNames.get(element) ?? []) {
      if (!(name in vars)) {
        element.style.removeProperty(name);
      }
    }
    for (const [name, value] of Object.entries(vars)) {
      if (value == null) {
        element.style.removeProperty(name);
      }
      else {
        element.style.setProperty(name, value);
      }
    }
    writtenNames.set(element, Object.keys(vars));
  }, { immediate: true, flush: "sync" }));
};

/**
 * Lie des variables CSS à des valeurs réactives, sans re-rendre le composant qui les déclare :
 * `v-css-vars="positionVars"`, avec `const positionVars = () => ({ "--fs-x": sizeToVar(position.value.x) })` dans
 * `setup`. Dans un `v-for`, la fonction s'écrit dans le template pour lire l'item.
 *
 * La valeur est une fonction, que le rendu crée sans l'appeler : il ne lit donc pas les valeurs réactives, et ne
 * dépend pas d'elles. C'est la directive qui l'appelle, dans son propre effet, et écrit les variables sur son
 * élément à chaque changement, comme `v-show` écrit `display`. Utile pour un style qui change à chaque image
 * (défilement, glisser-déposer) : avec `:style`, chaque changement re-rend tout le composant.
 */
export const vCssVars: Directive<HTMLElement, () => CssVars> = {
  // Avant l'insertion, comme `v-show` : l'élément apparaît déjà avec ses variables.
  beforeMount(element, { value }) {
    bind(element, value);
  },
  // Le rendu crée une nouvelle fonction, qui peut lire d'autres valeurs (l'item d'un v-for) ; et un `:style`
  // écrit en chaîne a pu effacer les variables.
  updated(element, { value }) {
    bind(element, value);
  },
  beforeUnmount(element) {
    handles.get(element)?.stop();
    handles.delete(element);
    writtenNames.delete(element);
  }
};
