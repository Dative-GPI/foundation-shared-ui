// Compare deux relevés de fonts-snapshot.mjs et liste les polices qui changent, regroupées, avec les stories touchées.
//
//   node dev/storybook/scripts/fonts-diff.mjs <avant.json> <après.json>
//
// IGNORE_CLASSES (classes séparées par des virgules) : des classes ajoutées ou retirées par le changement, à ne pas
// compter comme un écart de structure (`IGNORE_CLASSES=fs-text-fonts`). Deux relevés du même build ne diffèrent pas.
import { readFileSync } from "fs";

const [before, after] = process.argv.slice(2).map((file) => JSON.parse(readFileSync(file, "utf8")));
const ignored = new Set((process.env.IGNORE_CLASSES ?? "").split(",").filter((name) => name !== ""));
const classesOf = (record) => record.split("|")[0].split(".").filter((name) => !ignored.has(name)).join(".");
const fontOf = (record) => record.split("|").slice(1).join("|");

const groups = new Map();
const failures = [];
let compared = 0;
let changed = 0;
let structural = 0;

for (const [id, elements] of Object.entries(before)) {
  const others = after[id];
  if (others == null || elements.failure || others.failure) {
    failures.push(`${id} : ${others == null ? "absente du second relevé" : elements.failure ?? others.failure}`);
    continue;
  }
  for (const [path, record] of Object.entries(elements)) {
    const other = others[path];
    if (other == null || classesOf(record) !== classesOf(other)) {
      structural++;
      continue;
    }
    compared++;
    if (fontOf(record) === fontOf(other)) {
      continue;
    }
    changed++;
    const [, ownText, ...font] = record.split("|");
    const key = `${classesOf(record) || "(sans classe)"} [texte propre : ${ownText === "1" ? "oui" : "non"}] ${font.join(" ")} → ${other.split("|").slice(2).join(" ")}`;
    const group = groups.get(key) ?? { count: 0, stories: new Set() };
    group.count++;
    group.stories.add(id);
    groups.set(key, group);
  }
  structural += Object.keys(others).filter((path) => elements[path] == null).length;
}

console.log(`${Object.keys(before).length} stories, ${compared} éléments comparés, ${changed} polices différentes, ${structural} écarts de structure`);
failures.forEach((failure) => console.log(`échec : ${failure}`));
[...groups].sort((a, b) => b[1].count - a[1].count).forEach(([key, group]) => {
  const stories = [...group.stories];
  console.log(`\n${group.count} × ${key}\n   ${stories.slice(0, 6).join(", ")}${stories.length > 6 ? ` (+${stories.length - 6})` : ""}`);
});
