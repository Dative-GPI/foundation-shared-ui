---
paths:
  - "dev/storybook/**/*.ts"
  - "dev/storybook/**/*.vue"
---

# Stories

Les bonnes pratiques générales viennent du skill `/write-stories` (géré par Storybook). Ce qui suit est propre à ce dépôt.

- Fichier : `dev/storybook/src/stories/<shared|core>/<même chemin que le composant>/<Nom>.stories.ts`.
- Titre : `'<Shared|Core>/Components/<Dossier>/<Nom>'`, calqué sur l'arborescence du composant ; `tags: ['autodocs']`.
- Le composant est importé par son chemin de paquet (`@dative-gpi/foundation-*-components/components/...`), comme dans la lib.
- Un composant de présentation (`shared-components`, suffixe `UI`) a des stories qui passent tout par `args` : état nominal, vide, chargement, erreur ou désactivé quand la prop existe.
- Un composant connecté (`core-components`) obtient ses données par l'API mockée : ajouter les données dans `src/mocks/<entités>.mock.ts` et la route dans `mockApp()` de `src/plugins/axiosmock.ts` (URL de `organisations/dative/...`, via `onGetWithRegex`). Jamais d'appel réseau réel, jamais de données en dur dans la story pour contourner le service.
- Un mock respecte le DTO de l'API (`*InfosDTO`, `*DetailsDTO`) : tous les champs que le constructeur du modèle lit, sinon la story plante au chargement.
- Une fonction `play` documente une interaction ; aucune CI ne l'exécute aujourd'hui, elle ne remplace donc pas une vérification.
