// Ajoute au node_modules les paquets natifs de la plateforme courante (liaisons d'esbuild, rollup, oxc…) que le verrou
// prévoit et qui n'y sont pas, comme l'aurait fait un `npm ci` sur cette plateforme. Lancé par test-stories.sh dans
// l'image Docker de Playwright (Linux), dont le node_modules est celui de l'hôte : un `npm ci` sur le Mac n'y installe que
// les paquets darwin, et Vitest échoue au démarrage (`Cannot find module @rollup/rollup-linux-arm64-gnu`).
//
// Retenus : les paquets du verrou dont os, cpu et libc acceptent la plateforme, absents ou à une autre version. Chacun
// est téléchargé depuis l'URL du verrou, vérifié contre son intégrité, puis décompressé à son chemin. Pas de
// `npm install` : sous Linux, il remplace les paquets darwin du node_modules partagé par ceux de Linux, et le Mac ne
// trouve plus les siens. Sans effet quand rien ne manque (CI sous Linux, lancements suivants).
//
//   node dev/storybook/scripts/install-native-bindings.mjs
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const { platform, arch } = process;
const libc = platform === "linux" ? (process.report.getReport().header.glibcVersionRuntime ? "glibc" : "musl") : null;

// La règle de npm (npm-install-checks) : la valeur est dans la liste, ou la liste n'a que des exclusions (`!win32`) dont
// aucune ne la vise.
const accepts = (list, value) => {
  const entries = [list].flat();
  const allowed = entries.filter((entry) => !entry.startsWith("!"));
  return !entries.includes(`!${value}`) && (allowed.length === 0 || allowed.includes(value));
};

const installedVersion = (path) => {
  try {
    return JSON.parse(readFileSync(join(ROOT, path, "package.json"), "utf-8")).version;
  }
  catch {
    return null;
  }
};

const download = async ({ resolved, integrity }) => {
  const response = await fetch(resolved).catch((error) => {
    throw new Error(`${resolved} : ${error.message}`, { cause: error });
  });
  if (!response.ok) {
    throw new Error(`${resolved} : HTTP ${response.status}`);
  }
  const tarball = Buffer.from(await response.arrayBuffer());
  const [, algorithm, digest] = /^(\w+)-(\S+)/.exec(integrity);
  if (createHash(algorithm).update(tarball).digest("base64") !== digest) {
    throw new Error(`${resolved} : contenu différent de l'intégrité du verrou`);
  }
  return tarball;
};

// Décompressé à part, puis renommé : un lancement interrompu ne laisse pas à son chemin un paquet à moitié écrit, que le
// lancement suivant prendrait pour installé.
const extract = (path, tarball) => {
  const target = join(ROOT, path);
  mkdirSync(join(ROOT, "node_modules/.tmp"), { recursive: true });
  const staging = mkdtempSync(join(ROOT, "node_modules/.tmp/native-"));
  try {
    execFileSync("tar", ["-xzf", "-", "--strip-components=1", "-C", staging], { input: tarball });
    chmodSync(staging, 0o755); // mkdtemp le crée en 0700
    rmSync(target, { recursive: true, force: true });
    mkdirSync(dirname(target), { recursive: true });
    renameSync(staging, target);
  }
  finally {
    rmSync(staging, { recursive: true, force: true });
  }
};

const lock = JSON.parse(readFileSync(join(ROOT, "package-lock.json"), "utf-8"));
const missing = Object.entries(lock.packages).filter(([path, entry]) =>
  (entry.os || entry.cpu || entry.libc)
  && (!entry.os || accepts(entry.os, platform))
  && (!entry.cpu || accepts(entry.cpu, arch))
  && (!entry.libc || (libc !== null && accepts(entry.libc, libc)))
  && installedVersion(path) !== entry.version);

if (missing.length > 0) {
  const names = missing.map(([path, entry]) => `${path.slice(path.lastIndexOf("node_modules/") + "node_modules/".length)} ${entry.version}`);
  console.log(`Paquets natifs ${platform}-${arch} du verrou absents du node_modules, ajoutés : ${names.join(", ")}`);
  const tarballs = await Promise.all(missing.map(([, entry]) => download(entry)));
  missing.forEach(([path], index) => extract(path, tarballs[index]));
}
