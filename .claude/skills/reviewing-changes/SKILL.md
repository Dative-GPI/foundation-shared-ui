---
name: reviewing-changes
description: Fait relire la branche courante ou une PR GitHub de foundation-shared-ui par l'agent lib-reviewer, dans un contexte neuf, impact sur les consommateurs compris. Il peut poster les constats en commentaires de revue sur la PR. À utiliser quand on demande une review, une relecture, un contrôle de conformité, ou de commenter une PR.
argument-hint: "[<numéro de PR> [--post]]"
disable-model-invocation: true
---

# Relire des changements

Entrée : `$ARGUMENTS`.
- Vide : relire la branche courante contre `origin/main`.
- `<numéro de PR>` : relire cette PR.
- `--post` en plus : poster les constats sur la PR.

## 1. Préparer

- **Branche courante** : `git fetch origin main`. La base est `origin/main`.
- **PR** : `gh pr view <n> --json headRefName,baseRefName,title,body`. Lancer `git fetch origin <head> <base>`, puis relire dans un worktree pour ne pas toucher l'arbre de travail : `git worktree add ../review-<n> origin/<head>`. La base est `origin/<base>`.
- **Consommateur** : chercher un checkout de DAT-Foundation à côté du dépôt (`../DAT-Foundation`). S'il n'existe pas, le dire : l'impact consommateurs ne sera pas mesuré.

## 2. Relire

Lancer l'agent `lib-reviewer` avec : le répertoire (le worktree le cas échéant), la base et le chemin de DAT-Foundation.

## 3. Restituer

Présenter les constats tels quels, regroupés par fichier, bloquants d'abord, puis l'impact consommateurs. Ne pas les réinterpréter, mais retirer un constat que la lecture du code infirme, en le disant.

## 4. Poster (seulement avec `--post`)

Une seule revue, de type commentaire, avec un commentaire par constat sur sa ligne :

```bash
gh api repos/Dative-GPI/foundation-shared-ui/pulls/<n>/reviews -X POST --input <fichier.json>
```

avec `{"event": "COMMENT", "body": "<synthèse et impact consommateurs>", "comments": [{"path": "<fichier>", "line": <ligne>, "side": "RIGHT", "body": "<constat, règle, correction>"}]}`. En français, directs et concis. Rien pour un fichier conforme. Jamais `APPROVE` ni `REQUEST_CHANGES`, jamais de merge ni de modification de la PR.

Nettoyer à la fin : `git worktree remove ../review-<n>`.
