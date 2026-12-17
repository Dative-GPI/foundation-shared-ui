#!/usr/bin/env bash
# Banc d'essai des composants virtuels face à virtua, TanStack Virtual, vue-virtual-scroller,
# Vuetify et un rendu complet (stories `Tests/Virtuals/Benchmark`). Chaque cas s'exécute dans
# l'image Docker de Playwright, CPU ralenti, contre le Storybook lancé sur l'hôte
# (`npm run storybook -w foundation-storybook`).
#
#   dev/storybook/scripts/benchmark-virtuals.sh                          # tous les cas
#   dev/storybook/scripts/benchmark-virtuals.sh list:fs-virtual:100000   # <story>:<implementation>[:<count>]
#
# Stories : list, list-in-page, list-variable-heights, grid, grid-in-page, wrap, et table-search (une recherche tapée
# lettre par lettre dans une table de 2 000 lignes en mode front : fs-virtual et fs-data-table seulement).
# Implementations : fs-virtual, virtua, tanstack, vue-virtual-scroller, vuetify, fs-data-table, v-for.
# Variables : THROTTLE (4 par défaut), OUT (fichier JSON Lines des résultats,
# dev/storybook/benchmark-virtuals.jsonl par défaut, ignoré par git), TIMEOUT (secondes par cas, 600 par défaut).
set -uo pipefail

STORYBOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_ROOT="$(cd "$STORYBOOK_DIR/../.." && pwd)"
THROTTLE="${THROTTLE:-4}"
# Un chemin absolu, monté tel quel dans le conteneur. Sans `realpath -m`, que le realpath de macOS ne connaît pas.
OUT="${OUT:-$STORYBOOK_DIR/benchmark-virtuals.jsonl}"
[[ "$OUT" = /* ]] || OUT="$PWD/$OUT"
TIMEOUT="${TIMEOUT:-600}"

SPECS=("$@")
if [[ ${#SPECS[@]} -eq 0 ]]; then
  for i in fs-virtual virtua tanstack vue-virtual-scroller vuetify; do SPECS+=("list:$i:100000"); done
  SPECS+=("list:v-for:10000")
  for i in fs-virtual virtua tanstack vue-virtual-scroller; do SPECS+=("list-in-page:$i:100000"); done
  SPECS+=("list-in-page:v-for:10000")
  for i in fs-virtual virtua tanstack vue-virtual-scroller vuetify; do SPECS+=("list-variable-heights:$i:100000"); done
  for i in fs-virtual virtua tanstack vuetify; do SPECS+=("grid:$i:10000"); done
  SPECS+=("grid:fs-data-table:1000" "grid:v-for:1000" "grid-in-page:fs-virtual:10000")
  SPECS+=("table-search:fs-virtual:2000" "table-search:fs-data-table:2000")
  for i in fs-virtual virtua vue-virtual-scroller; do SPECS+=("wrap:$i:100000"); done
  SPECS+=("wrap:v-for:10000")
  for i in fs-virtual virtua tanstack vue-virtual-scroller; do SPECS+=("list:$i:1000000"); done
fi

PLAYWRIGHT_VERSION="$(cd "$STORYBOOK_DIR" && node -p "require('playwright/package.json').version")"
IMAGE="mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble"
touch "$OUT"

for spec in "${SPECS[@]}"; do
  # localhost désigne le conteneur : Chromium est redirigé vers l'hôte, où tourne le Storybook.
  docker run --rm --init --ipc=host --add-host=host.docker.internal:host-gateway \
    --user "$(id -u):$(id -g)" -e HOME=/tmp -e THROTTLE="$THROTTLE" -e OUT="$OUT" \
    -v "$REPO_ROOT:$REPO_ROOT" -v "$(dirname "$OUT"):$(dirname "$OUT")" -w "$STORYBOOK_DIR" \
    "$IMAGE" \
    bash -c "export HOST_IP=\$(getent ahostsv4 host.docker.internal | awk 'NR==1{print \$1}'); timeout $TIMEOUT node scripts/benchmark-virtuals.mjs '$spec'" \
    || echo "{\"story\":\"${spec%%:*}\",\"implementation\":\"$spec\",\"failure\":\"délai dépassé ou plantage\"}" | tee -a "$OUT"
done
