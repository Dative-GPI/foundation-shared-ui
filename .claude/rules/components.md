---
paths:
  - "src/**/*.vue"
  - "src/*/foundation-*-components/**/*.ts"
  - "src/shared/foundation-shared-visualization/**/*.ts"
---

# Composants

## Forme
- `defineComponent({ name: "FSXxx", components: { ... }, props: { ... }, emits: [...], setup(props, { emit }) { ... } })` ; jamais de `<script setup>`. `name` est égal au nom du fichier.
- Ordre dans `setup()` : 1. composables, 2. `ref`, 3. `computed`, 4. méthodes et handlers, 5. `watch` (toujours en dernier), 6. `onMounted`, 7. `return` à plat, constantes du template comprises (`ColorEnum`…).
- `ref()` uniquement, jamais `reactive()`. Toute valeur dérivée passe par `computed()`, jamais par une expression calculée dans le template.
- Les props sont immuables : on émet une nouvelle valeur (`emit("update:modelValue", { ...props.modelValue, champ })`). Tout event émis est déclaré dans `emits`.
- Chaque prop déclare `type`, `required` et, si elle est optionnelle, `default` (une fonction pour un objet ou un tableau).
- Dans les callbacks (`.filter`, `.map`, `.find`, `.some`, `.every`, `.forEach`, `.reduce`, `.sort`…), jamais de paramètre à une lettre : `.filter(folder => ...)`, pas `.filter(f => ...)`.
- Textes affichés : `$tr("clé.en-kebab-case", "Fallback anglais", ...paramètres)` (règle ESLint `tr-kebab-case`).

## Nommage et emplacement
- Composant exporté : préfixe `FS` et nom de fichier **unique dans tout le dépôt** (l'auto-import des consommateurs indexe par nom de fichier). Vérifier avec `find src -name "<Nom>.vue"` avant de créer.
- Dans la lib, un composant en importe un autre explicitement, par son chemin de paquet (`@dative-gpi/foundation-shared-components/components/...`), et le déclare dans `components`. Jamais de chemin relatif qui traverse un paquet.
- Séparation présentation / données :
  - `shared-components` : composants de présentation. Ils reçoivent tout par props et n'appellent aucun service. Un composant d'affichage d'entité y prend le suffixe `UI` (`FSFolderTileUI`).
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
