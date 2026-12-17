#!/usr/bin/env bash
# Relève, dans chaque story d'un build Storybook statique, la police calculée de chaque élément affiché (taille,
# interligne, espacement, graisse, famille), après la fonction play, dans le Chromium de l'image Docker de Playwright.
# Deux relevés, avant et après un changement, montrent ce qu'il fait au rendu des textes : 571 stories en 3 minutes.
#
#   (cd dev/storybook && npx storybook build --quiet -o <dossier>)        # sur chaque version (un worktree par version)
#   dev/storybook/scripts/fonts-snapshot.sh <dossier avant> avant.json
#   dev/storybook/scripts/fonts-snapshot.sh <dossier après> après.json
#   node dev/storybook/scripts/fonts-diff.mjs avant.json après.json
#
# Variables : WIDTH (largeur de la fenêtre, 1280 par défaut ; 1000 pour les tailles mobiles, isMobileSized suivant
# outerWidth, que Chromium aligne sur la fenêtre), PARALLEL (6 pages à la fois par défaut), FILTER (ne relever que les
# stories dont l'id contient ce texte).
set -euo pipefail

STORYBOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_ROOT="$(cd "$STORYBOOK_DIR/../.." && pwd)"
BUILD="$(cd "$1" && pwd)"
touch "$2"
OUT="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"

PLAYWRIGHT_VERSION="$(cd "$STORYBOOK_DIR" && node -p "require('playwright/package.json').version")"
IMAGE="mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble"

exec docker run --rm --init --ipc=host \
  --user "$(id -u):$(id -g)" -e HOME=/tmp -e WIDTH="${WIDTH:-1280}" -e PARALLEL="${PARALLEL:-6}" -e FILTER="${FILTER:-}" \
  -v "$REPO_ROOT:$REPO_ROOT" -v "$BUILD:$BUILD:ro" -v "$(dirname "$OUT"):$(dirname "$OUT")" \
  -w "$STORYBOOK_DIR" \
  "$IMAGE" \
  node scripts/fonts-snapshot.mjs "$BUILD" "$OUT"
