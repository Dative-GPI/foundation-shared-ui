---
paths:
  - "src/**/*.vue"
  - "src/*/foundation-*-components/**/*.ts"
  - "src/shared/foundation-shared-visualization/**/*.ts"
---

# Composants

## Forme
- `defineComponent({ name: "FSXxx", components: { ... }, props: { ... }, emits: [...], setup(props, { emit }) { ... } })` ; jamais de `<script setup>`. `name` est égal au nom du fichier.
- Ordre dans `setup()` : 1. composables, 2. `ref`, 3. `computed`, 4. méthodes et handlers, 5. `watch` (toujours en dernier), 6. `return` à plat, constantes du template comprises (`ColorEnum`…).
- `ref()` uniquement, jamais `reactive()`. Toute valeur dérivée passe par `computed()`, jamais par une expression calculée dans le template. Le type de retour d'un `computed` n'est annoté que si l'inférence l'élargit (`null`, union, objet littéral).
- Premier chargement : `watch(source, handler, { immediate: true })`, jamais `onMounted` suivi du même appel dans un `watch` : un seul chemin pour le premier chargement et les suivants.
- Égalité stricte (`===`, `!==`). Seule exception : `== null` / `!= null` pour « null ou undefined ».
- Chaînes et imports entre guillemets doubles. lodash s'importe en `import _ from "lodash"`.

## Props, events et attributs
- Dans le template, une prop se lit toujours `props.x`, `setup(props)` renvoyant `props` (`return { props, ... }`), jamais `x` ni `$props.x` : explicite, une valeur de même nom renvoyée par `setup()` ne peut pas la masquer, et `props.x` a le type avec le `default` appliqué (`$props` est typé comme les props publiques, donc `T | undefined`). Un composant sans logique a quand même `setup(props) { return { props }; }`.
- Une variable de slot ne s'appelle jamais `props` (`#activator="{ props }"` de Vuetify) : dans le slot, elle masquerait les props du composant. La renommer : `#activator="{ props: activatorProps }"`.
  ESLint (`vue/no-restricted-syntax`) refuse `$props` et une variable de slot nommée `props`.
- Chaque prop déclare `type`, `required` et, si elle est optionnelle, `default` : `null` pour l'absence de valeur (jamais `undefined`), une fonction pour un objet ou un tableau. Une prop dont le défaut est `null` l'admet dans son type : `Object as PropType<GroupFilters | null>`, et pour une fonction `[Function, null] as PropType<((id: string) => RouteLocationRaw) | null>` (Vue refuse `Function as PropType<… | null>`). Une prop requise n'a pas de `default`. ESLint (`null-default-props`, `dev/eslint/rules`) le vérifie.
- Les props sont immuables : on émet une nouvelle valeur (`emit("update:modelValue", { ...props.modelValue, champ })`).
- Nom d'un event : `update:x`, un verbe seul (`click`, `submit`, `remove`) ou `verbe:objet`, l'objet en camelCase (`click:submitButton`, comme `update:modelValue`).
- **Tout event émis ou relayé est déclaré dans `emits`.** Sinon le listener du parent reste dans `$attrs`, part vers l'enfant, puis est rappelé par le relais : le handler du parent s'exécute deux fois. Attention en ajoutant une déclaration : un event déclaré sort de `$attrs`, donc un sous-composant qui le recevait implicitement ne le reçoit plus. Il faut alors le relayer explicitement (`@click="$emit('click', $event)"`) et vérifier chaque relais.
- Un composant qui en enveloppe un autre (`FSNumberField` autour de `FSTextField`) **déclare** les props qu'il lui transmet, sans les recopier : elles vivent dans un fichier `.ts` à côté du composant enveloppé (`fields/textFieldDefinition.ts`), que les deux importent. Nommage : `<composant>PropsDefinition` (toutes ses props, `textFieldPropsDefinition`), `<composant>ForwardedProps` (la définition de celles que l'enveloppe transmet : `omitProps(textFieldPropsDefinition, ["modelValue"])`, sans celles qu'elle redéfinit ou fixe elle-même), `<composant>Props` (leurs valeurs : `computed(() => pickProps(props, textFieldForwardedProps))`, liées par `v-bind="textFieldProps"`). L'enveloppe déclare `{ ...textFieldForwardedProps, modelValue: … }` (`omitProps` et `pickProps` : `@dative-gpi/foundation-shared-components/utils`). Une prop déclarée sort de `$attrs` : sans `pickProps`, elle n'arrive plus au composant enveloppé, sans erreur. Les événements, de même : `<composant>EmitsDefinition` (objet de validateurs typés, `textFieldEmitsDefinition`), `<composant>ForwardedEmits` (`omitEmits(…)`, sans ceux que l'enveloppe émet elle-même), `<composant>Listeners` (`relayEmits(emit, textFieldForwardedEmits)`, liés par `v-on="textFieldListeners"`) ; un événement déclaré sort de `$attrs`, sans relais le parent ne le reçoit plus. Sa story `Default` vérifie dans une `play` qu'une prop transmise s'affiche et qu'un événement transmis arrive une fois (`toHaveBeenCalledTimes(1)`). Laissée dans `$attrs`, une prop transmise n'est ni typée pour le consommateur ni listée dans la doc servie aux agents ; et `props: { ...FSTextField.props }` ne suffit pas, le type des props d'un `.vue` importé étant perdu.
- Un champ vidé (bouton d'effacement ou clavier) émet `null`, et son `update:modelValue` le dit (`string | null`, `number | null`). Un composant qui l'enveloppe **propage** l'absence de valeur à son propre parent : jamais un `if (value == null) return;` qui l'avale, ni un `?? 0` qui la remplace.
- Relayer `$attrs` à un autre élément que la racine impose `inheritAttrs: false`, sinon chaque attribut arrive deux fois (écouteur appelé deux fois, classe et style doublés). On répartit alors avec `rootAttrs` / `innerAttrs` (`@dative-gpi/foundation-shared-components/utils`) : `v-bind="rootAttrs($attrs)"` sur la racine (classe, style et props de mise en page), `v-bind="innerAttrs($attrs)"` sur l'élément relayé (écouteurs et props). Ne pas oublier les formes étalées (`{ ...$attrs, ...props }`). Sur la racine seule, `v-bind="$attrs"` est redondant mais toléré (lisible quand la racine a des branches `v-if` / `v-else`).

## Champ composé
- Un champ composé construit sa valeur (`modelValue`) à partir de parties saisies séparément : nombre + unité (`FSTimeStepField`, `FSTimeField`), latitude + longitude (`FSMapAddressField`), période + jours + heure (`FSPeriodicField`), ou une seule partie dont l'écriture diffère de la valeur (le texte « 45. » de `FSNumberField`, qui vaut `45`).
- Il peut être « dirty » : ce qu'il affiche ne correspond plus à la valeur du parent (une unité choisie, un nombre vide). C'est la seule raison d'un état local : les parties vivent dans `actualParts`. Un composant qui ne peut pas l'être (chaque combinaison de parties est une valeur : les heures et minutes de `FSClock`, toujours renseignées) n'en a pas : il lit ses parties dans la prop (`computed`) et émet la valeur entière à chaque changement.
- Il passe par `useCompositeValue` (`@dative-gpi/foundation-shared-components/composables`), qui porte la règle ; le champ n'écrit que ses deux conversions :
  - `fromValue(value)` : les parties d'une valeur, `null` donnant des parties vides (ou à leur valeur par défaut, pour une partie sans état vide comme l'unité) ;
  - `toValue(parts)` : la valeur si toutes les parties requises sont renseignées, `null` sinon, jamais complétée par une valeur inventée. Exception, des parties qui s'additionnent (heures + minutes de `FSDurationField`) : une partie vide vaut `0` quand une autre est renseignée, `null` quand toutes sont vides. Elle peut être asynchrone (recherche d'adresse, expression lue après la frappe) : seul le résultat de la dernière saisie est émis.
- Le template lie `actualParts.x` et appelle `update({ x: $event })`. Le composable émet la valeur recalculée si elle diffère de la dernière émise (choisir une unité quand le nombre est vide n'émet rien). Quand `modelValue` change, il compare avec la dernière valeur émise : l'écho de celle-ci laisse les parties telles quelles (l'unité reste affichée quand le nombre vidé a émis `null`) ; une autre valeur, venue du parent (chargement, réinitialisation), recalcule toutes les parties, `null` vidant le champ.
- Ses stories : un exemple `<Composant>EmptiedPart.vue` (le champ en `v-model`, la valeur affichée, un bouton « Reset » qui la remet à `null`) et une `play` qui vide une partie (le parent reçoit `null`, les autres parties restent affichées), la complète (le parent reçoit la valeur entière), puis réinitialise (le champ est vidé).
- Un état d'affichage qui ne fait pas partie de la valeur (mois affiché d'un calendrier, page d'une table) n'est pas une partie : il ne passe pas par `useCompositeValue`.

## Formulaires
- Les règles (`rules`) se vérifient au moment que choisit le formulaire (`validateOn` de `FSForm`, lu par `useRules`) : par défaut à la soumission, puis à chaque saisie. Aucun champ ne les vérifie hors de ce moment.
- Une soumission refusée affiche les messages et désactive le bouton de soumission tant que la saisie n'est pas valide ; il se réactive dès qu'elle l'est. Avant la première soumission, il n'est désactivé que pour une valeur incomplète. La validité vient du formulaire (`v-model` de `FSForm`) : `null` avant toute vérification, et le bouton se désactive sur `=== false`.
- Une date se choisit de préférence dans un calendrier qui désactive les dates non autorisées, plutôt que d'être refusée après coup : l'utilisateur ne peut pas saisir l'erreur.

## Modification confirmée
- Une valeur modifiée dans un dialog ou un menu puis enregistrée par son bouton de validation (date choisie dans un calendrier, traductions) est une modification confirmée, comme le `VConfirmEdit` de Vuetify : rien n'est émis pendant la saisie, la valeur l'est à l'enregistrement. Elle passe par `useConfirmEdit` (`@dative-gpi/foundation-shared-components/composables`), avec les mêmes `fromValue` / `toValue` qu'un champ composé.
- `edit()` à chaque ouverture (`watch` sur le `dialog` ou le `menu`) : les parties (`actualParts`) sont recopiées, en profondeur, depuis la valeur du parent. Annuler ou fermer n'a rien à faire, la saisie abandonnée est oubliée. Jamais `ref(props.x)` : le dialog modifierait l'objet du parent avant l'enregistrement.
- Le bouton de validation appelle `save()` et se désactive avec `!canSave` : il manque une partie requise (une date-heure sans date), et `toValue` ne la complète jamais par une valeur inventée. Le bouton d'effacement, hors du dialog, émet `null` directement.
- Le contenu du dialog ou du menu est un `FSForm`, que le bouton de validation soumet (`type="submit"` dans le formulaire, ou `validate()` du formulaire pour le bouton de `FSDialogSubmit`, qui est hors du contenu) ; le dialog garde sa présentation. Les règles du champ (`rules`) s'y vérifient comme dans tout formulaire, à sa soumission : `FSBaseField` autour de ce qui saisit la valeur (calendrier, horloge), avec `:rules="props.rules"` et `:validationValue="actualValue"`, s'inscrit au formulaire et affiche ses messages ; son en-tête, toujours affiché, porte le libellé du champ (`label`, `required`), et `:maxWidth="null"` quand le contenu dépasse la largeur d'un champ (deux mois côte à côte). Une soumission valide appelle `save()` ; refusée, le dialog reste ouvert, sans rien émettre, et le bouton de validation se désactive jusqu'à ce que la saisie soit valide (voir « Formulaires ») : le formulaire parent ne reçoit jamais une valeur qu'il refuserait. À chaque ouverture, avec `edit()`, la validation du formulaire repart à zéro (`resetValidation()`).
- Valeurs par défaut : `fromValue(null)` (création) peut préremplir des parties, visibles dans le formulaire. Une valeur existante (mise à jour) n'en reçoit jamais : un formulaire de mise à jour montre ce qui est enregistré, pas ce qu'on aurait créé.
- Ses stories : une `play` qui modifie, annule, vérifie que le parent n'a rien reçu (ni son objet changé), puis rouvre et valide (le parent reçoit sa valeur d'origine).

## Affichage
- Aucun `<style>` dans un composant : le SCSS vit dans `styles/`, avec des classes `fs-*`. Pas de `style="..."` littéral : une classe. `:style` seulement pour une valeur calculée (variable CSS).
- Mise en page avec `FSRow` / `FSCol`, pas de `<div>`. Une couleur écrite dans notre code passe par `ColorEnum`, jamais par une chaîne littérale.
- Une prop qui reçoit une couleur se type `ColorBase` (`string | ColorEnum`), ou `ColorBase[]` pour un dégradé, jamais `ColorEnum` seul : une entité (statut, alerte, catégorie…) porte souvent une couleur hors enum (`"#33FF33"`), qu'elle doit pouvoir passer telle quelle.
- `core-components` n'utilise pas Vuetify directement (`<v-…>`) : il passe par les composants `FS*` de `shared-components`, dont c'est le rôle d'envelopper Vuetify.
- Textes affichés : `$tr("clé.en-kebab-case", "Fallback anglais", ...paramètres)`, toujours avec le fallback anglais (règle ESLint `tr-kebab-case`).

## Nommage et emplacement
- Une copie locale d'une valeur, modifiable avant d'être émise (traductions éditées dans un dialog, page d'une table, parties d'un champ composé), s'appelle `actualX`. Un état d'affichage qui n'est pas une valeur se nomme par ce qu'il est (`displayedMonth`), une valeur calculée par ce qu'elle contient (`visibleHeaders`, `filteredItems`). Jamais `innerX`, qui ne dit rien (ESLint `no-restricted-syntax`) ; seule exception, `innerAttrs` (les attributs de l'élément intérieur, pendant de `rootAttrs`).
- Composant exporté : préfixe `FS` et nom de fichier **unique dans tout le dépôt** (l'auto-import des consommateurs indexe par nom de fichier). Vérifier avec `find src -name "<Nom>.vue"` avant de créer.
- Dans la lib, un composant en importe un autre explicitement, par son chemin de paquet (`@dative-gpi/foundation-shared-components/components/...`), et le déclare dans `components`. Jamais de chemin relatif qui traverse un paquet.
- Séparation présentation / données :
  - `shared-components` : composants de présentation. Ils reçoivent tout par props et n'appellent aucun service.
  - Le suffixe `UI` désigne un composant purement front : il ne charge aucune entité et affiche ce qu'on lui donne (`FSFolderTileUI`). C'est ce qui permet d'afficher une liste comme on affiche une entité (les tuiles). Il n'implique pas qu'une version connectée existe.
  - `core-components` : composants connectés. Ils chargent les données via les composables de `core-services` et délèguent l'affichage au composant `UI` (`FSFolderTile` → `FSFolderTileUI`).
- Un composant partagé vit à un seul endroit ; jamais de copie entre paquets.

## Données
- Jamais `ServiceFactory.http` ni `axios` dans un composant : un appel HTTP passe par une ServiceFactory et un composable du paquet services.
- Une instance de composable Bones ne garde que son dernier `get`/`getMany` : pour charger deux entités en parallèle, deux instances (voir `services.md`).
- Un `watch` sur des filtres compare l'ancienne et la nouvelle valeur (`_.isEqual`) avant de relancer un `getMany`.

## Code à ne pas prendre en exemple
- `FSDataTableUI.vue` (et `FSDataTable.vue` qui l'enveloppe) : voué à être remplacé. On le corrige si nécessaire, on ne copie jamais ses patterns ailleurs et on n'y ajoute pas de fonctionnalité sans en parler d'abord.

## API publique
- Ajouter, renommer ou retirer une prop, un event, un slot ou un export change l'API des consommateurs : le signaler dans la PR (« Impact consommateurs »). Préférer l'ajout d'une prop optionnelle à la modification d'une prop existante.
- Tout composant créé ou modifié a ses stories (`stories.md`).
