---
name: verifying-changes
description: Vérifie les changements de la branche comme la CI de foundation-shared-ui (conventions sur les lignes ajoutées, ESLint, vue-tsc, tests unitaires Vitest, tests de stories dans Docker, build Storybook), en ne lançant que ce que le diff touche. À utiliser avant tout commit de fin de tâche, avant d'ouvrir ou de mettre à jour une PR, ou quand on demande de « vérifier », « lancer les tests », « type-check » ou « valider ».
argument-hint: "[--plan] [--all] [--skip-build] [--skip-tests] [--skip-stories] [--report <fichier>]"
allowed-tools: Bash(python3 .claude/skills/verifying-changes/scripts/verify.py *)
---

# Vérifier les changements

Une seule commande :

```bash
python3 .claude/skills/verifying-changes/scripts/verify.py $ARGUMENTS
```

- La base est `merge-base(HEAD, origin/main)`. Faire `git fetch origin main` avant si la branche est ancienne ; `--base <ref>` pour une branche empilée sur une autre.
- `--plan` affiche les étapes et leur raison sans rien lancer.
- Logs complets dans `.verify-logs/<étape>.log` ; en cas d'échec, le script affiche les lignes d'erreur.
- `--report <fichier>` écrit le tableau des résultats en Markdown, à coller dans la PR.
- Les tests de stories tournent dans l'image Docker Playwright (Docker requis) ; seules les stories dont les imports touchent le diff sont lancées (`vitest --changed`), toutes avec `--all` ou une configuration modifiée.

`npm run type-check` contrôle **tout** le dépôt : une erreur dans un fichier que la branche ne touche pas existe aussi sur la base. Le vérifier sur un worktree de la base (`git worktree add`) avant de la corriger, et la signaler plutôt que l'embarquer dans une PR hors sujet.

## Boucle de correction

1. Lancer le script.
2. S'il échoue : lire le log de l'étape, corriger la cause, relancer.
3. Après 3 échecs sur la même erreur, s'arrêter et rapporter : l'erreur exacte, ce qui a été tenté, l'hypothèse restante.

Interdits pour obtenir un vert : supprimer ou désactiver un test, affaiblir une assertion, `any` / `as unknown as` / `@ts-ignore` pour faire taire une erreur de type, désactiver une règle ESLint, contourner une convention sans justification écrite.

## Ce que le script ne prouve pas

- **Le comportement non couvert** : une story sans `play` ne prouve que le rendu sans erreur. Pour un changement de comportement, ajouter la `play` (ou le test unitaire du composable) qui échoue sans le changement.
- **Le rendu visuel** : aucun test ne compare de captures. Pour un changement visible, `/ui-review`.
- **L'impact consommateurs** : un changement d'API publique compile ici et peut casser DAT-Foundation. Chercher les usages dans le consommateur (`git grep` dans DAT-Foundation) et les lister dans la PR.
- **La montée d'une dépendance** (Bones.UI, Vuetify…) : lire son changelog ou son diff, repérer les changements de comportement que les types ne voient pas, chercher leurs usages ici.
