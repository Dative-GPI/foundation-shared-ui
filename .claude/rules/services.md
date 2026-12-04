---
paths:
  - "src/*/foundation-*-services/**/*.ts"
  - "src/*/foundation-*-domain/**/*.ts"
---

# Services et domaine

## Couches
- Un domaine n'importe aucun service ni composant. Un service n'importe **rien** d'un paquet `*-components` : ni composant, ni modèle, ni utilitaire. Ce qui est partagé entre services et composants vit dans le domaine (`*-domain/models`, `*-domain/tools`).
- Shared n'importe rien de core ni d'admin.

## Modèles (domaine)
- Par entité, dans `models/<entités>/` : `<Entité>InfosDTO` / `<Entité>Infos` (liste), `<Entité>DetailsDTO` / `<Entité>Details extends <Entité>Infos` (détail), `<Entité>Filters` (toujours au pluriel), `Create<Entité>DTO`, `Update<Entité>DTO`, exportés par l'`index.ts` du dossier.
- `constructor(params: <Entité>DTO)` copie chaque champ du DTO ; les tableaux sont copiés (`.slice()`) ; les sous-objets sont construits avec leur classe ; une date ISO devient un epoch via `isoToEpoch` (`shared-domain/tools/datesTools.ts`), protégée si elle est nullable (`params.x ? isoToEpoch(params.x) : null`).
- Un champ optionnel côté API est typé `T | null` et le constructeur ne suppose jamais sa présence.

## Services
- Une ServiceFactory par entité : `new ServiceFactory<DetailsDTO, Details>("<entité>", Details).createComplete<...>(ENTITIES_URL, ENTITY_URL, Infos)` ou `.create(factory => factory.build(...))`. Un appel non standard passe par `factory.addCustom(...)`.
- Un composable s'écrit `export const useX = () => { ... }`, jamais `function`.
- Composables exportés : `use<Entité>` (`get`), `use<Entités>` (`getMany`), `useCreate<Entité>`, `useUpdate<Entité>`, `useRemove<Entité>`, `useSubscribeTo<Entités>`.
- URLs : fonctions de `config/urls/` (`ENTITIES_URL()`, `ENTITY_URL(id)`), construites sur `CORE_URL()` / `GATEWAY_URL()` ; jamais de chaîne brute ailleurs. Tout paramètre placé dans un chemin passe par `encodeURIComponent`.
- `addUpdate` envoie un **POST** sur `ENTITY_URL(id)`.

## Sémantique Bones.UI (≥ 1.1)
- Une instance de `get`/`getMany` annule son appel précédent ; seul le dernier met à jour `entity`/`entities`. Deux chargements simultanés = deux instances.
- `getMany(filtre)` prend uniquement ses arguments : jamais de fonction de filtre en dernier argument (le filtrage est fait par l'API).
- `update` renvoie une `Ref` : lire `.value`.
- Un composable qui en enveloppe un autre (`useUpdateLocation`) renvoie la même forme que l'original (mêmes noms, mêmes types).
