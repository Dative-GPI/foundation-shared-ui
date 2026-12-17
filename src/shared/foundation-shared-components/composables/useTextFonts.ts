import { effectScope, watch } from "vue";

import { useBreakpoints } from "./useBreakpoints";

let started = false;

// Déclare une seule fois les variables de police que lisent les classes text-* (styles/globals/text_fonts.scss), dans
// une feuille de style, sur la classe fs-text-fonts : un composant qui porte cette classe n'a pas à les poser dans son
// style. Pas sur la racine du document : un élément habillé d'une classe text-* hors d'un tel composant (champ de
// FSClock, jour du calendrier) prendrait ces tailles au lieu d'hériter celles de son parent.
// La feuille suit fontStyles (useBreakpoints), qui change quand la fenêtre passe le seuil de isMobileSized. Son watch
// vit dans un scope détaché, pour ne pas s'arrêter avec le composant qui l'a lancé.
export const useTextFonts = (): void => {
  if (started) {
    return;
  }
  started = true;
  effectScope(true).run(() => {
    const { fontStyles } = useBreakpoints();
    const sheet = document.createElement("style");
    sheet.id = "fs-text-fonts";
    document.head.appendChild(sheet);
    watch(fontStyles, (styles) => {
      const declarations = Object.entries(styles).map(([name, value]) => `${name}: ${value};`);
      sheet.textContent = `.fs-text-fonts { ${declarations.join(" ")} }`;
    }, { immediate: true });
  });
};
