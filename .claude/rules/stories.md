---
paths:
  - "dev/storybook/**/*.ts"
  - "dev/storybook/**/*.vue"
---

# Stories

Les bonnes pratiques générales viennent du skill `/write-stories` (géré par Storybook). Ce qui suit est propre à ce dépôt.

- Fichier : `dev/storybook/src/stories/<shared|core>/<même chemin que le composant>/<Nom>.stories.ts`.
- Titre : `"<Shared|Core>/Components/<Dossier>/<Nom>"`, calqué sur l'arborescence du composant ; `tags: ["autodocs"]`.
- ESLint contrôle Storybook comme la lib (`npm run lint`, en CI) : guillemets doubles, indentation, aucune variable inutilisée. Un `template` s'écrit entre accents graves, même sur une ligne.
- Le composant est importé par son chemin de paquet (`@dative-gpi/foundation-*-components/components/...`), comme dans la lib.
- Un composant de présentation (`shared-components`, suffixe `UI`) a des stories qui passent tout par `args` : état nominal, vide, chargement, erreur ou désactivé quand la prop existe.
- Un composant connecté (`core-components`) obtient ses données par l'API mockée : ajouter les données dans `src/mocks/<entités>.mock.ts` et la route dans `mockApp()` de `src/plugins/axiosmock.ts` (URL de `organisations/dative/...`, via `onGetWithRegex`). Jamais d'appel réseau réel, jamais de données en dur dans la story pour contourner le service.
- Un mock respecte le DTO de l'API (`*InfosDTO`, `*DetailsDTO`) : tous les champs que le constructeur du modèle lit, sinon la story plante au chargement.
- Chaque story est un test exécuté en CI (rendu dans Chromium, `play`, accessibilité) : une story qui plante ou laisse une promesse rejetée fait échouer la PR.
- Une story qui émet un avertissement de Vue (`[Vue warn]` : prop invalide ou manquante, attribut ou listener non hérité, composant non résolu…) échoue (`beforeEach` / `afterEach` de `.storybook/preview.ts`). Corriger la cause : la story si elle passe une prop inexistante ou oublie d'enregistrer un composant, la lib si sa prop est mal typée (avec un test qui échoue sans la correction). Jamais de `console.warn` neutralisé pour obtenir un vert.
- Une story n'écoute pas `update:x` pour faire redescendre la valeur : le décorateur `withVModel` (`.storybook/withVModel.decorator.ts`) tient lieu de v-model pour chaque `update:x` que le composant déclare, et le composant affiche la valeur émise. Un `fn()` dans les `args` reçoit toujours l'event.
- Un comportement se teste dans une `play` : `args` avec `fn()` (`import { expect, fn } from "storybook/test"`), action par le `userEvent` du contexte de `play`, requêtes sur `canvas` (par rôle ou libellé, sans `within`), puis `expect(args.onX).toHaveBeenCalledTimes(n)` ou une assertion sur le rendu.
- `render: (args) => ({ props: Object.keys(args), setup() { return { args }; }, ... })` : jamais `argTypes` dans le contexte de `render` (retiré en Storybook 11).
- Une story qui montre une **composition** (plusieurs composants, un état, un formulaire) est un exemple écrit dans un `.vue`, pas un `template` en chaîne : `<dossier de la story>/examples/<Composant><Cas>.vue`. L'exemple est du code comme celui d'une application : il suit `components.md` (`defineComponent`, `FSRow` / `FSCol`, `ColorEnum`, `$tr`, état en `ref`), sans importer les composants `FS*` (l'auto-import s'en charge, comme chez les consommateurs). Un `style="…"` y est permis, une application n'ayant pas les classes `fs-*` de la lib (`style="min-height: 0px"` pour qu'une liste rétrécisse dans un parent en flex) ; une couleur passe quand même par `ColorEnum`, sur la prop `color` d'un composant `FS*`. La story le rend et affiche sa source :
  ```ts
  import ButtonVariations from "./examples/ButtonVariations.vue";
  import ButtonVariationsSource from "./examples/ButtonVariations.vue?raw";

  export const Variations: Story = {
    render: () => h(ButtonVariations),
    parameters: { controls: { disable: true }, docs: { source: { code: ButtonVariationsSource } } }
  };
  ```
  Son extrait (doc des agents, panneau Code) devient la source du `.vue` (`.storybook/exampleSnippets.ts`). `npm run type-check` vérifie les types des exemples comme ceux d'une application (`npm run type-check:examples`, `tsconfig.examples.json`) : une erreur dans un exemple est souvent une prop de la lib mal typée, à corriger dans la lib, pas à contourner dans l'exemple. Une story qui montre **un** composant et ses props reste pilotée par `args`, sans `render` ou avec `<FSXxx v-bind="args" />` : son extrait suit les contrôles.
- Chaque composant garde une story `Default` pilotée par `args` (contrôles et table des props, que les exemples n'ont pas). Les props requises du composant se renseignent dans les `args` de la **meta**, pas de la story : une story d'exemple (`render: () => h(...)`) n'a pas d'`args`, et `StoryObj<typeof meta>` exige alors les props requises. Les données qu'elles lisent sont déclarées avant la meta (sinon « Cannot access … before initialization » au chargement). Un conteneur (`FSAccordion`, `FSTabs`, `FSCarousel`…) y reçoit des enfants fixes : `<FSXxx v-bind="args"><FSXxxItem … /></FSXxx>`.
- Une story qui n'est qu'un test (hors catalogue, titre `Tests/...`) porte `tags: ["!dev", "!autodocs", "!manifest"]` : `!manifest` la retire de la doc servie aux agents (MCP), qui la prendraient pour un composant.
- Lancer les stories modifiées : `dev/storybook/scripts/test-stories.sh <fichiers…>` (Docker).
