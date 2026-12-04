#!/usr/bin/env python3
"""Vérification déterministe des conventions de foundation-shared-ui sur les lignes ajoutées.

Seules les règles qu'une expression régulière détecte sans ambiguïté sont ici ;
les autres relèvent de la review (agent `lib-reviewer`). Chaque violation cite
le fichier de règles qui la justifie.

Modes :
  --hook             PostToolUse (Edit|Write|MultiEdit) : lit le JSON du hook sur
                     stdin, contrôle les lignes ajoutées du fichier édité par
                     rapport à HEAD. Exit 2 + stderr si violation (renvoyé à Claude).
  --stop             Stop : contrôle tout le diff de la branche (base = merge-base
                     avec origin/main). Bloque une seule fois (stop_hook_active).
  --base REF         Rapport sur tout le diff depuis merge-base(HEAD, REF). Exit 1
                     si violation. Utilisé par verify.py.
  --all PATH...      Contrôle toutes les lignes des fichiers donnés (calibrage).

Désactivation ponctuelle : FSUI_SKIP_CONVENTIONS=1.
"""
import json
import os
import re
import subprocess
import sys
from dataclasses import dataclass
from typing import Callable, Iterable, List, Optional, Tuple

RULES_DIR = ".claude/rules"
BASE_REF = "origin/main"
COMPONENT_PACKAGES = (
    "src/shared/foundation-shared-components/components/",
    "src/core/foundation-core-components/components/",
    "src/admin/foundation-admin-components/components/",
    "src/shared/foundation-shared-visualization/components/",
)


def is_code(path: str) -> bool:
    return path.startswith("src/") and path.endswith((".ts", ".vue")) and "node_modules/" not in path \
        and "/foundation-shared-loader/" not in path


def package_of(path: str) -> str:
    match = re.match(r"src/\w+/(foundation-[a-z-]+)/", path)
    return match.group(1) if match else ""


def is_services(path: str) -> bool:
    return is_code(path) and package_of(path).endswith("-services")


def is_domain(path: str) -> bool:
    return is_code(path) and package_of(path).endswith("-domain")


def is_shared(path: str) -> bool:
    return is_code(path) and path.startswith("src/shared/")


def is_component_file(path: str) -> bool:
    return path.endswith(".vue") and path.startswith(COMPONENT_PACKAGES)


CALLBACK_METHODS = r"(?:filter|map|find|findIndex|findLast|findLastIndex|some|every|forEach|flatMap|reduce|sort|toSorted)"
CALLBACK_RE = re.compile(r"\." + CALLBACK_METHODS + r"\(\s*(?:async\s*)?(?:\(([^()]*)\)|([A-Za-z_$][\w$]*))\s*(?::[^=]*)?=>")


def one_letter_params(line: str) -> Optional[str]:
    for match in CALLBACK_RE.finditer(line):
        raw = match.group(1) if match.group(1) is not None else match.group(2)
        for param in raw.split(","):
            name = param.split(":")[0].strip().lstrip(".")
            if len(name) == 1 and name != "_":
                return name
    return None


def import_from(pattern: str) -> Callable[[str], bool]:
    compiled = re.compile(r"""(?:\bfrom\s*|\bimport\s*\(\s*|^\s*import\s+)["']@dative-gpi/""" + pattern)
    return lambda line: compiled.search(line) is not None


@dataclass
class Check:
    code: str
    applies: Callable[[str], bool]
    matcher: Callable[[str], bool]
    message: str
    rule: str


def rx(pattern: str, flags: int = 0) -> Callable[[str], bool]:
    compiled = re.compile(pattern, flags)
    return lambda line: compiled.search(line) is not None


CHECKS: List[Check] = [
    Check("LAYER-SERVICES-COMPONENTS", is_services, import_from(r"foundation-[a-z]+-components"),
          "Un service n'importe rien d'un paquet de composants : déplacer ce qui est partagé dans le domaine.",
          "services.md"),
    Check("LAYER-DOMAIN", is_domain, import_from(r"foundation-[a-z]+-(?:components|visualization)|foundation-(?:core|admin)-services"),
          "Un domaine n'importe ni composant ni service métier.", "services.md"),
    Check("LAYER-SHARED", is_shared, import_from(r"foundation-(?:core|admin)-"),
          "Shared n'importe rien de core ni d'admin.", "services.md"),
    Check("BONES-GETMANY-FILTER", is_code,
          rx(r"(?<!ComposableFactory\.)\bgetMany\w*\([^;]*,\s*(?:\(\s*\w*\s*(?::[^)]*)?\)|\w+)\s*=>"),
          "Fonction de filtre passée à `getMany` : Bones.UI ≥ 1.1 ne l'accepte plus, le filtrage est fait par l'API.",
          "services.md"),
    Check("TS-ONE-LETTER-PARAM", is_code, lambda line: one_letter_params(line) is not None,
          "Paramètre de callback à une lettre : le nommer (`folder => ...`).", "components.md"),
    Check("TS-VAR", is_code, rx(r"(?:^|[;{(]\s*)var\s+[A-Za-z_$]"),
          "`var` interdit : `const` (ou `let` si réassigné).", "components.md"),
    Check("TS-SUPPRESS", is_code, rx(r"@ts-(?:ignore|expect-error|nocheck)(?!\s*[:\-–—]?\s*\S.{8,})"),
          "Suppression d'erreur TypeScript sans justification : corriger le type, ou expliquer pourquoi il ne peut pas être exprimé.",
          "../../CLAUDE.md"),
    Check("VUE-REACTIVE", is_code, rx(r"(?<![\w.])reactive\s*(?:<[^>]*>)?\s*\("),
          "`reactive()` interdit : `ref()` uniquement.", "components.md"),
    Check("VUE-SCRIPT-SETUP", lambda path: path.endswith(".vue"), rx(r"<script\b[^>]*\bsetup\b"),
          "`<script setup>` interdit : `defineComponent({ setup() {...} })`.", "components.md"),
    Check("VUE-HTTP-IN-COMPONENT", lambda path: is_code(path) and path.endswith(".vue"),
          rx(r"\bServiceFactory\.http\b|\baxios\s*\.|from\s*[\"']axios[\"']"),
          "Appel HTTP dans un composant : passer par une ServiceFactory et un composable du paquet services.",
          "components.md"),
    Check("VUE-STORE", is_code, rx(r"""from\s*["'](?:pinia|vuex)["']"""),
          "Pinia/Vuex interdits : état global en refs de module dans un composable.", "components.md"),
]

COMMENT_RE = re.compile(r"^\s*(?://(?!\s*@ts-)|\*|/\*|<!--)")


def git(*args: str) -> str:
    result = subprocess.run(["git", *args], capture_output=True, text=True)
    return result.stdout if result.returncode == 0 else ""


def repo_root() -> str:
    return git("rev-parse", "--show-toplevel").strip() or os.getcwd()


_RENAMES: dict = {}


def renamed_from(base: str) -> dict:
    """Nouveau chemin -> ancien chemin, pour les fichiers déplacés depuis `base`."""
    if base not in _RENAMES:
        renames = {}
        for line in git("diff", "-M", "--name-status", base).splitlines():
            parts = line.split("\t")
            if len(parts) == 3 and parts[0].startswith("R"):
                renames[parts[2]] = parts[1]
        _RENAMES[base] = renames
    return _RENAMES[base]


def added_lines(base: Optional[str], path: str) -> List[Tuple[int, str]]:
    """Lignes ajoutées (n°, texte) du fichier de travail par rapport à `base`."""
    tracked = git("ls-files", "--error-unmatch", path) if base else ""
    if not base or not tracked.strip():
        try:
            with open(path, encoding="utf-8", errors="replace") as handle:
                return [(number, text.rstrip("\n")) for number, text in enumerate(handle, 1)]
        except OSError:
            return []
    # Un fichier déplacé (git mv) est comparé à son ancien chemin : seules ses lignes modifiées comptent.
    source = renamed_from(base).get(path)
    diff = git("diff", "-U0", "-M", "--no-color", base, "--", *([source] if source else []), path)
    lines: List[Tuple[int, str]] = []
    current = 0
    for raw in diff.splitlines():
        if raw.startswith("@@"):
            match = re.search(r"\+(\d+)", raw)
            current = int(match.group(1)) if match else 0
        elif raw.startswith("+") and not raw.startswith("+++"):
            lines.append((current, raw[1:]))
            current += 1
    return lines


def check_lines(path: str, lines: Iterable[Tuple[int, str]]) -> List[str]:
    checks = [check for check in CHECKS if check.applies(path)]
    if not checks:
        return []
    found = []
    for number, text in lines:
        if COMMENT_RE.match(text):
            continue
        for check in checks:
            if check.matcher(text):
                found.append(f"{path}:{number} [{check.code}] {check.message} (règle : {RULES_DIR}/{check.rule})\n    > {text.strip()[:160]}")
    return found


def check_new_component(path: str) -> List[str]:
    """Un nouveau .vue d'un paquet de composants : nom unique (auto-import) et `name` égal au fichier."""
    if not is_component_file(path) or git("ls-files", "--error-unmatch", path).strip() and not is_new_on_branch(path):
        return []
    found = []
    file_name = os.path.basename(path)
    homonyms = [other for other in git("ls-files", "--cached", "--others", "--exclude-standard", *COMPONENT_PACKAGES).split()
                if os.path.basename(other) == file_name and other != path]
    if homonyms:
        found.append(f"{path} [VUE-NAME-COLLISION] `{file_name}` existe déjà ({', '.join(homonyms)}) : l'auto-import indexe par nom de fichier, "
                     f"les deux entreraient en collision chez le consommateur. (règle : {RULES_DIR}/components.md)")
    try:
        with open(path, encoding="utf-8", errors="replace") as handle:
            source = handle.read()
    except OSError:
        return found
    expected = os.path.splitext(file_name)[0]
    declared = re.search(r"defineComponent\(\s*\{[^}]*?\bname:\s*[\"']([\w-]+)[\"']", source, re.S)
    if "defineComponent" in source and (not declared or declared.group(1) != expected):
        found.append(f"{path} [VUE-COMPONENT-NAME] `name` doit valoir \"{expected}\" (nom du fichier). (règle : {RULES_DIR}/components.md)")
    return found


_NEW_ON_BRANCH: Optional[set] = None


def is_new_on_branch(path: str) -> bool:
    global _NEW_ON_BRANCH
    if _NEW_ON_BRANCH is None:
        base = merge_base(BASE_REF)
        _NEW_ON_BRANCH = set(git("diff", "--name-only", "--diff-filter=A", base).split())
    return path in _NEW_ON_BRANCH


def check_file(path: str, lines: Iterable[Tuple[int, str]]) -> List[str]:
    return check_lines(path, lines) + check_new_component(path)


def changed_files(base: str) -> List[str]:
    files = set(git("diff", "--name-only", "--diff-filter=AMR", base).split())
    files.update(git("ls-files", "--others", "--exclude-standard").split())
    return sorted(path for path in files if os.path.isfile(path))


def merge_base(ref: str) -> str:
    return git("merge-base", "HEAD", ref).strip() or "HEAD"


def report(violations: List[str]) -> str:
    header = f"{len(violations)} violation(s) de convention sur les lignes ajoutées :"
    return "\n".join([header, *violations])


def read_payload() -> dict:
    try:
        raw = sys.stdin.read() if not sys.stdin.isatty() else ""
        return json.loads(raw) if raw.strip() else {}
    except (ValueError, OSError):
        return {}


def branch_violations(ref: str) -> List[str]:
    base = merge_base(ref)
    return [violation for path in changed_files(base) for violation in check_file(path, added_lines(base, path))]


def main(argv: List[str]) -> int:
    if os.environ.get("FSUI_SKIP_CONVENTIONS") == "1":
        return 0
    os.chdir(repo_root())

    if argv[:1] == ["--hook"]:
        payload = read_payload()
        path = (payload.get("tool_input") or {}).get("file_path", "")
        if not path:
            return 0
        path = os.path.relpath(path) if os.path.isabs(path) else path
        if path.startswith(".."):
            return 0
        violations = check_file(path, added_lines("HEAD", path))
        if violations:
            print(report(violations) + "\nCorrige avant de continuer.", file=sys.stderr)
            return 2
        return 0

    if argv[:1] == ["--stop"]:
        payload = read_payload()
        if payload.get("stop_hook_active"):
            return 0
        violations = branch_violations(BASE_REF)
        if violations:
            print(report(violations) + "\nCorrige ces violations avant de terminer, ou explique pourquoi l'une d'elles est justifiée.", file=sys.stderr)
            return 2
        return 0

    if argv[:1] == ["--base"] and len(argv) == 2:
        violations = branch_violations(argv[1])
        print(report(violations) if violations else "Conventions : OK (aucune violation sur les lignes ajoutées).")
        return 1 if violations else 0

    if argv[:1] == ["--all"] and len(argv) > 1:
        violations = [violation for path in argv[1:] for violation in check_lines(path, added_lines(None, path))]
        print(report(violations) if violations else "Conventions : OK")
        return 1 if violations else 0

    print(__doc__, file=sys.stderr)
    return 64


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
