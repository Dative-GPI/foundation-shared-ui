#!/usr/bin/env bash
# Compare le temps de montage de composants qui affichent du texte (story `Tests/Benchmark/Texts`) entre deux
# versions de la lib. Chaque version est un build Storybook statique ; les deux tournent dans le même Chromium (image
# Docker de Playwright), CPU ralenti, un montage chacune à tour de rôle : la charge de la machine pèse autant sur les
# deux, alors que deux lancements séparés peuvent varier de 25 %.
#
#   (cd dev/storybook && npx storybook build --quiet -o <dossier>)              # sur chaque version (un worktree par version)
#   dev/storybook/scripts/benchmark-texts.sh <dossier A> <dossier B>             # FSText:2000 FSSpan:2000 FSTextField:300 FSText:360
#   dev/storybook/scripts/benchmark-texts.sh <dossier A> <dossier B> FSSpan:2000 # <composant>:<nombre>
#
# Composants : FSText, FSSpan, FSTextField (`TextsBenchmark.vue` pour en ajouter). Variables : THROTTLE (4 par
# défaut), RUNS (montages mesurés par version, 30 par défaut), OUT (fichier JSON Lines des résultats,
# dev/storybook/benchmark-texts.jsonl par défaut, ignoré par git).
set -euo pipefail

STORYBOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_ROOT="$(cd "$STORYBOOK_DIR/../.." && pwd)"
BUILD_A="$(cd "$1" && pwd)"
BUILD_B="$(cd "$2" && pwd)"
shift 2
OUT="${OUT:-$STORYBOOK_DIR/benchmark-texts.jsonl}"
touch "$OUT"
OUT="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"

PLAYWRIGHT_VERSION="$(cd "$STORYBOOK_DIR" && node -p "require('playwright/package.json').version")"
IMAGE="mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble"

exec docker run --rm --init --ipc=host \
  --user "$(id -u):$(id -g)" -e HOME=/tmp -e THROTTLE="${THROTTLE:-4}" -e RUNS="${RUNS:-30}" -e OUT="$OUT" \
  -v "$REPO_ROOT:$REPO_ROOT" -v "$BUILD_A:$BUILD_A:ro" -v "$BUILD_B:$BUILD_B:ro" -v "$(dirname "$OUT"):$(dirname "$OUT")" \
  -w "$STORYBOOK_DIR" \
  "$IMAGE" \
  node scripts/benchmark-texts.mjs "$BUILD_A" "$BUILD_B" "$@"
