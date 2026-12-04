#!/usr/bin/env python3
"""Vérifie la branche comme la CI de foundation-shared-ui, en ne lançant que ce que le diff touche.

Étapes : conventions (lignes ajoutées), lint (ESLint), types (vue-tsc), tests unitaires (Vitest),
tests de stories (Vitest en navigateur, dans l'image Docker Playwright), build Storybook.

Usage : python3 .claude/skills/verifying-changes/scripts/verify.py [options]
  --base REF        Référence de comparaison (défaut : origin/main ; la base est merge-base(HEAD, REF)).
  --all             Tout lancer, quel que soit le diff (lint de tout le dépôt compris).
  --plan            Afficher les étapes qui seraient lancées, sans rien exécuter.
  --skip-build      Ne pas construire Storybook.
  --skip-tests      Ne pas lancer les tests unitaires.
  --skip-stories    Ne pas lancer les tests de stories.
  --report FICHIER  Écrire le tableau des résultats en Markdown (pour la description de PR).

Logs complets : .verify-logs/<étape>.log
"""
import argparse
import os
import re
import subprocess
import sys
import time
from typing import List, Optional, Tuple

LOG_DIR = ".verify-logs"
ERROR_RE = re.compile(r"error|erreur|✕|FAIL|failed|ERR!|violation", re.I)
ANSI_RE = re.compile(r"\x1b\[[0-9;]*m")
VITEST_RE = re.compile(r"^\s*(?:×|FAIL\b)|AssertionError|Unhandled (?:Rejection|Error)|^\w*Error: |originated in|sans mock|^\s*(?:Test Files|Tests|Errors)\s")


def git(*args: str) -> str:
    result = subprocess.run(["git", *args], capture_output=True, text=True)
    return result.stdout if result.returncode == 0 else ""


def changed_files(base: str) -> List[str]:
    files = set(git("diff", "--name-only", "--diff-filter=AMRD", base).split())
    files.update(git("ls-files", "--others", "--exclude-standard").split())
    return sorted(files)


class Step:
    def __init__(self, name: str, command: List[str], reason: str, cwd: Optional[str] = None):
        self.name, self.command, self.reason, self.cwd = name, command, reason, cwd


def plan(files: List[str], args: argparse.Namespace, base: str) -> List[Step]:
    root_configs = ("package.json", "package-lock.json", "tsconfig.json", "tsconfig.app.json", "tsconfig.node.json",
                    "env.d.ts", "vite.d.ts", "eslint.config.js")
    code = [path for path in files if path.endswith((".ts", ".vue"))]
    src_code = [path for path in code if path.startswith("src/") and os.path.isfile(path)]
    touches_src = any(path.startswith("src/") for path in files)
    touches_config = any(path in root_configs or path.endswith("/package.json") or path.startswith("dev/eslint/") for path in files)
    touches_storybook = any(path.startswith("dev/storybook/") for path in files)
    touches_tests = any(path.startswith("tests/") for path in files)

    steps = [Step("conventions", ["python3", ".claude/hooks/check_conventions.py", "--base", base],
                  "lignes ajoutées depuis la base")]

    if args.all or touches_config:
        steps.append(Step("lint", ["npm", "run", "lint"], "tout le dépôt" if args.all else "configuration modifiée"))
    elif src_code:
        steps.append(Step("lint", ["npx", "eslint", *src_code], f"{len(src_code)} fichier(s) de src/ modifié(s)"))

    if args.all or touches_config or code:
        steps.append(Step("types", ["npm", "run", "type-check"], "code ou configuration TypeScript modifié"))

    if not args.skip_tests and (args.all or touches_src or touches_tests or touches_config):
        steps.append(Step("tests", ["npm", "test"], "tests unitaires : src/ ou tests/ modifié"))

    if not args.skip_stories and (args.all or touches_src or touches_storybook or touches_config):
        script = "dev/storybook/scripts/test-stories.sh"
        if args.all or touches_config:
            steps.append(Step("stories", [script], "toutes les stories (configuration modifiée)" if not args.all else "toutes les stories"))
        else:
            # Vitest ne garde que les stories dont le graphe d'imports contient un fichier modifié.
            steps.append(Step("stories", [script, "--changed", base], "stories touchées par le diff (vitest --changed)"))

    if not args.skip_build and (args.all or touches_src or touches_storybook or touches_config):
        steps.append(Step("storybook", ["npx", "storybook", "build", "--quiet", "-o", os.path.abspath(f"{LOG_DIR}/storybook-static")],
                          "composants ou stories modifiés", cwd="dev/storybook"))
        steps.append(Step("snippets", ["node", "scripts/check-example-snippets.mjs", os.path.abspath(f"{LOG_DIR}/storybook-static")],
                          "extraits des exemples .vue dans le build Storybook", cwd="dev/storybook"))
    return steps


def run(step: Step) -> Tuple[bool, float, str]:
    log_path = os.path.join(LOG_DIR, f"{step.name}.log")
    started = time.time()
    with open(log_path, "w", encoding="utf-8") as log:
        log.write(f"$ {' '.join(step.command)}\n\n")
        log.flush()
        result = subprocess.run(step.command, cwd=step.cwd, stdout=log, stderr=subprocess.STDOUT, text=True)
    return result.returncode == 0, time.time() - started, log_path


def error_excerpt(log_path: str, limit: int = 25) -> str:
    with open(log_path, encoding="utf-8", errors="replace") as handle:
        lines = [ANSI_RE.sub("", line.rstrip()) for line in handle]
    if any(line.strip().startswith("Test Files") for line in lines):
        # Sortie Vitest : les tests en échec, les erreurs non gérées et le résumé, pas les avertissements Vue.
        lines = [line for line in lines if VITEST_RE.search(line)]
    else:
        lines = [line for line in lines if ERROR_RE.search(line)] or lines[-limit:]
    shown = lines[:limit]
    more = f"\n    … {len(lines) - limit} ligne(s) de plus dans {log_path}" if len(lines) > limit else ""
    return "\n".join(f"    {line}" for line in shown) + more


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--base", default="origin/main")
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--plan", action="store_true")
    parser.add_argument("--skip-build", action="store_true")
    parser.add_argument("--skip-tests", action="store_true")
    parser.add_argument("--skip-stories", action="store_true")
    parser.add_argument("--report")
    args = parser.parse_args()

    os.chdir(git("rev-parse", "--show-toplevel").strip() or os.getcwd())
    base = git("merge-base", "HEAD", args.base).strip()
    if not base:
        print(f"Impossible de calculer merge-base(HEAD, {args.base}) : faire `git fetch origin` d'abord.", file=sys.stderr)
        return 2
    if not os.path.isdir("node_modules"):
        print("node_modules absent : lancer `npm install` à la racine d'abord.", file=sys.stderr)
        return 2

    files = changed_files(base)
    steps = plan(files, args, base)
    print(f"Base : {args.base} ({base[:9]}) — {len(files)} fichier(s) modifié(s)")
    for step in steps:
        print(f"  • {step.name:<12} {step.reason}")
    if args.plan:
        return 0
    if any(step.name == "stories" for step in steps) and subprocess.run(["docker", "info"], capture_output=True).returncode != 0:
        print("Docker indisponible : les tests de stories tournent dans l'image Playwright. Démarrer Docker, "
              "ou relancer avec --skip-stories et le signaler.", file=sys.stderr)
        return 2

    os.makedirs(LOG_DIR, exist_ok=True)
    results = []
    for step in steps:
        print(f"\n▶ {step.name} …", flush=True)
        ok, duration, log_path = run(step)
        results.append((step, ok, duration, log_path))
        print(f"{'✔' if ok else '✘'} {step.name} ({duration:.0f} s) — {log_path}")
        if not ok:
            print(error_excerpt(log_path))

    failed = [step.name for step, ok, _, _ in results if not ok]
    print("\n" + ("Tout est vert." if not failed else f"Échec : {', '.join(failed)}."))

    if args.report:
        rows = "\n".join(f"| {step.name} | {'✅' if ok else '❌'} | {step.reason} | {duration:.0f} s |"
                         for step, ok, duration, _ in results)
        with open(args.report, "w", encoding="utf-8") as handle:
            handle.write(f"Base : `{args.base}` (`{base[:9]}`)\n\n| Étape | Résultat | Périmètre | Durée |\n|---|---|---|---|\n{rows}\n")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
