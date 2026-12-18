#!/usr/bin/env bash
# Exécute les tests de stories (Vitest en mode navigateur, Chromium piloté par Playwright)
# dans l'image Docker officielle de Playwright : même Chromium, mêmes polices et mêmes
# bibliothèques qu'en CI, rien à installer sur l'hôte.
#
#   dev/storybook/scripts/test-stories.sh                      # toutes les stories
#   dev/storybook/scripts/test-stories.sh src/stories/shared/FSButton.stories.ts
#
# Les arguments sont passés à `vitest run --project storybook` (`--changed <ref>` : seulement
# les stories dont le graphe d'imports contient un fichier modifié depuis <ref>). Le dépôt est
# monté dans le conteneur avec le node_modules de l'hôte, où un `npm ci` sur le Mac n'a mis que
# les paquets natifs de darwin (esbuild, rollup, oxc…) : avant Vitest, install-native-bindings.mjs
# y ajoute ceux de Linux, aux versions du verrou (rien quand ils y sont : en CI, l'hôte est sous
# Linux).
# Déjà dans l'image (le conteneur relance ce script ainsi) : FSUI_NO_DOCKER=1.
set -euo pipefail

STORYBOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_ROOT="$(cd "$STORYBOOK_DIR/../.." && pwd)"

if [[ "${FSUI_NO_DOCKER:-}" == "1" ]]; then
  cd "$STORYBOOK_DIR"
  node scripts/install-native-bindings.mjs
  exec npx vitest run --project storybook "$@"
fi

# La version de l'image suit celle du paquet playwright installé : un écart casse le lancement de Chromium.
PLAYWRIGHT_VERSION="$(cd "$STORYBOOK_DIR" && node -p "require('playwright/package.json').version")"
IMAGE="mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble"

# Dans un worktree, .git renvoie au dépôt principal : on le monte aussi, pour `vitest --changed`.
GIT_DIR_COMMON="$(git -C "$REPO_ROOT" rev-parse --path-format=absolute --git-common-dir)"
MOUNTS=(-v "$REPO_ROOT:$REPO_ROOT")
[[ "$GIT_DIR_COMMON" != "$REPO_ROOT/"* ]] && MOUNTS+=(-v "$GIT_DIR_COMMON:$GIT_DIR_COMMON")

exec docker run --rm --init --ipc=host \
  --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e CI=1 -e STORYBOOK_DISABLE_TELEMETRY=1 -e FSUI_NO_DOCKER=1 \
  "${MOUNTS[@]}" -w "$STORYBOOK_DIR" \
  "$IMAGE" \
  "$STORYBOOK_DIR/scripts/test-stories.sh" "$@"
