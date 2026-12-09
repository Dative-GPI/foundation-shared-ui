# foundation-shared-ui

Toujours répondre en français. Montrer les chemins de fichiers quand on explore du code.

Bibliothèque front (Vue 3 + Vuetify 3) des produits DATIVE, publiée sur npm sous `@dative-gpi/foundation-*`. Elle est consommée par DAT-Foundation (Core.UI, Gateway.UI, Shared.UI) et les applications produits, dont X-Controls (Controls.Core.UI, Controls.Admin.UI). Les paquets sont publiés **en sources TypeScript** (`"main": "index.ts"`) : le consommateur compile notre code avec son propre `tsconfig`, donc une erreur de type ici devient une erreur chez lui.

@AGENTS.md

## Carte

| Paquet (`src/`) | Rôle | Peut importer |
|---|---|---|
| `shared/foundation-shared-domain` | Modèles, enums, outils purs | — |
| `shared/foundation-shared-services` | Services et composables Gateway (`/api/foundation/shared/v1`) | shared-domain |
| `shared/foundation-shared-components` | Composants `FS*` génériques, thèmes, règles de validation | shared-domain, shared-services |
| `shared/foundation-shared-visualization` | Graphiques (ECharts) | — |
| `shared/foundation-shared-loader` | Plugin Vite d'auto-import et maps de composants générées | — |
| `core/foundation-core-domain` | Modèles Core (`*InfosDTO`, `*Infos`, `*Details`, `*Filters`) | shared-domain, shared-services |
| `core/foundation-core-services` | Services Core (`/api/foundation/core/v1/organisations/:id`) | core-domain, shared-domain, shared-services |
| `core/foundation-core-components` | Composants connectés aux services Core (listes, tuiles, autocomplètes) | core-*, shared-* |
| `admin/foundation-admin-{domain,services}` | Équivalents Admin | admin-domain, shared-domain |
| `dev/storybook` | Catalogue, mocks d'API (`src/mocks`, `src/plugins/axiosmock.ts`) | tout |
| `tests` | Tests unitaires Vitest (fonctions pures, composables), rangés comme `src/` | tout |

Les dépendances entre paquets ne remontent jamais : shared n'importe rien de core ni d'admin, un domaine n'importe aucun service, **un service n'importe jamais rien d'un paquet de composants** (ni composant, ni modèle, ni utilitaire). Ce qui est partagé entre services et composants vit dans le domaine.

## Commandes

- Vérifier (lint, types, tests unitaires, tests de stories, build Storybook, comme la CI) : `python3 .claude/skills/verifying-changes/scripts/verify.py`
- Séparément : `npm run lint`, `npm run type-check` (lib, tests et exemples Storybook ; les exemples seuls : `npm run type-check:examples`), `npm test` (unitaires), `npm run test:stories [fichiers…]` (stories, dans Docker)
- Storybook local : `npm run storybook -w foundation-storybook`

## Flux de travail

- Branches `features/<sujet>` ou `fixes/<sujet>` depuis `origin/main` ; PR vers `main` sur GitHub (`Dative-GPI/foundation-shared-ui`) ; revue et merge **humains**. Jamais de push sur `main`, jamais de force push, jamais de merge.
- Commits : `type(portée): résumé` (`feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `ci`), la portée étant le composant ou le paquet (`fix(FSBaseFoldersList): …`, `chore(deps): …`).
- Publication : un tag poussé publie **tous** les paquets avec le nom du tag comme version (`publish-npm.yml`, lerna `--force-publish`). Ne jamais créer de tag sans qu'on le demande.
- `gh pr edit` échoue sur ce dépôt (API Projects classic dépréciée) : modifier une PR avec `gh api repos/Dative-GPI/foundation-shared-ui/pulls/<n> -X PATCH -F body=@<fichier>`.
- Une PR = un sujet. Une montée de dépendance et une évolution de composant vont dans deux PR.
- Pas de « prochaine itération » : finir proprement, ou s'arrêter et le dire.

## Règles

Les règles de code sont dans `.claude/rules/` et se chargent seules selon les fichiers lus (composants, services et domaine, stories). Règles transverses :
- Le code existant viole parfois ces règles (`getMany(filtre, fonction)`, `name` copié d'un autre composant, events relayés sans `emits`…). Ne pas copier un voisin sans le confronter aux règles : **les règles priment**.
- Toute modification d'API publique (prop, event, slot, export, signature de composable) est un changement pour les consommateurs : la PR le liste dans « Impact consommateurs », avec la migration à faire dans DAT-Foundation.
- Avant de changer ou de resserrer une API publique, chercher ses usages réels chez les consommateurs (Azure DevOps, organisation `Dative` : dépôts `DAT-Foundation` et `X-Controls`), sur la branche de développement (`dev`). La recherche de code Azure DevOps n'indexe que la branche par défaut (`master` pour X-Controls, en retard sur `dev`) : chercher dans un clone (`git grep -n "<FSXxx" origin/dev -- '*.vue'`). L'usage décide de la correction : une prop qu'un consommateur laisse vide pendant un chargement devient optionnelle, elle ne se resserre pas. La PR cite les usages trouvés.
- Un changement visible par un consommateur (API, comportement, apparence) s'ajoute aussi à la page `dev/storybook/src/docs/Releases.mdx`, sous « Next version » : ce qui change, quoi faire, la story qui le montre, un exemple écrit selon les règles. Elle est servie aux agents par le MCP. À la publication d'un tag, ce titre prend le numéro de version.
- Gestion des erreurs des handlers `async` : pas de convention à ce jour (dette https://www.wrike.com/open.htm?id=4619538307). Ne pas inventer de mécanisme global dans une PR qui ne traite pas ce sujet.
- **On n'écrit jamais `undefined`** : ni `?? undefined`, ni `| undefined` dans un type, ni `default: undefined`, ni `= undefined`. L'absence de valeur s'écrit `null`. Une API qui refuse `null` se corrige à la source (nos DTO, nos composables, Bones : `getMany` accepte un filtre `null` depuis bones-ui 1.1.4), jamais par une conversion. Exceptions : `== null` / `!= null` ; une prop ou un champ de Vuetify typé `T | undefined` reçoit `toVuetify(valeur)` (`shared-components/utils/vuetify.ts`, seule conversion de la lib) ; une autre API tierce (navigateur, `Intl`) qui exige `undefined`, écrite à l'appel avec un commentaire qui dit pourquoi. ESLint refuse `?? undefined`. Le code existant en contient encore (https://www.wrike.com/open.htm?id=4620243850) : ne pas le copier.
- Ne jamais réparer une erreur de type par `any`, `as unknown as`, `// @ts-ignore` ou `// @ts-expect-error` sans expliquer dans un commentaire pourquoi le type ne peut pas être exprimé.

## Tests

- **Unitaires** (`tests/`, Vitest, Node) : fonctions pures, constructeurs DTO → modèle, composables. Les specs ne vont pas à côté du code : les paquets sont publiés en sources sans liste `files`, elles partiraient chez les consommateurs.
- **Contenu des bundles** (`tests/shared/bundleContents.test.ts`) : pour quelques composants de base (`FSText`, `FSButton`, `FSTextField`…), la liste des fichiers de la lib qu'ils embarquent en production, après tree-shaking. S'il échoue, le diff montre les fichiers entrés : retirer l'import qui les tire, ou, si l'ajout est voulu, mettre la liste à jour en le justifiant dans la PR.
- **Stories** (`dev/storybook`, `@storybook/addon-vitest`) : chaque story est un test de rendu dans Chromium, qui échoue au moindre avertissement de Vue ; sa fonction `play` en fait un test d'interaction ; axe vérifie l'accessibilité (`a11y.test: "todo"` : signalé, pas bloquant). Elles tournent dans l'image Docker Playwright (`dev/storybook/scripts/test-stories.sh`), en local comme en CI : jamais de Chromium installé sur l'hôte. `npx storybook tools test run` (cité dans `AGENTS.md`) lance Chromium sur l'hôte : utiliser le script à la place.
- Un bug corrigé arrive avec le test qui échoue sans la correction : écrire le test, le voir échouer, puis corriger.
- Un comportement (event, interaction) se prouve par une `play` avec des assertions : `expect(args.onClick).toHaveBeenCalledTimes(1)`, pas seulement un rendu.
- On teste l'interface publique (props, events, slots, rendu), jamais l'état interne.
- Mocks d'API : `axios-mock-adapter` (`dev/storybook/src/plugins/axiosmock.ts`). Google Maps est simulé sous test (`src/mocks/googleMaps.mock.ts`).
- Interdit pour obtenir un vert : supprimer ou désactiver un test, affaiblir une assertion, passer l'accessibilité d'une story à `off`.

## Pièges

- **Auto-import par nom de fichier** : le loader indexe chaque `.vue` des paquets de composants par son seul nom de fichier. Deux fichiers de même nom, même dans deux paquets différents, entrent en collision chez le consommateur. Les maps (`foundation-shared-loader/plugin/mapping` et `dist/mapping`) sont régénérées par la CI au moment de la publication ; Storybook lit celles du dépôt. Un composant ajouté, renommé ou supprimé impose de les régénérer (`python3 importsGenerator.py` dans le paquet, puis `npm run build -w @dative-gpi/foundation-shared-loader`) : `tests/shared/importsMap.test.ts` échoue sinon.
- **À l'intérieur de la lib, les composants s'importent explicitement** (`import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue"`) et se déclarent dans `components: {}`. L'auto-import ne sert qu'aux applications consommatrices.
- **Bones.UI ≥ 1.1** (`ComposableFactory`) : une instance de composable ne garde que le **dernier** appel `get`/`getMany` (le précédent est annulé). Pour charger deux choses en parallèle, il faut deux instances. `getMany` ne prend plus de fonction de filtre en dernier argument. `update` renvoie une `Ref`.
- **TypeScript reste en 5.9 jusqu'à TypeScript 7.1** (conclusion du 2026-12-06, https://www.wrike.com/open.htm?id=4620239615) : vue-tsc et typescript-eslint ne prennent pas encore TypeScript 7 (Go) en charge, et la 6.0 n'apporte pas de gain qui justifie une montée. Ne pas relancer le sujet avant que la condition de reprise de la tâche soit remplie.
- Dépendances tierces : en `peerDependencies` du paquet qui les utilise, et en `dependencies` de `dev/storybook`. Les dépendances entre paquets internes sont en `dependencies` à `1.0.0` (lerna réécrit la version à la publication).
- Vuetify est importé composant par composant (`vite-plugin-vuetify`) : le projet de test Storybook pré-optimise ses modules (`optimizeDeps.include` de `dev/storybook/vite.config.ts`), sinon Vite recharge la page en plein test.
- `AGENTS.md` contient une section gérée par Storybook (entre les marqueurs `storybook-skills`) : ne pas l'éditer à la main.
