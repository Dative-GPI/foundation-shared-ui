import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// The auto-import maps of foundation-shared-loader list every component by its file name. Applications get maps
// regenerated at publication (importsGenerator.py); Storybook reads the ones committed here. A component missing from
// them renders as an unknown element in the Storybook examples: regenerate them with
// `python3 importsGenerator.py && npm run build -w @dative-gpi/foundation-shared-loader`.

const src = fileURLToPath(new URL("../../src", import.meta.url));
const loader = `${src}/shared/foundation-shared-loader`;

const projects: Record<string, string> = {
  "foundation-shared-components": "shared/foundation-shared-components/components",
  "foundation-admin-components": "admin/foundation-admin-components/components",
  "foundation-core-components": "core/foundation-core-components/components",
  "foundation-shared-visualization": "shared/foundation-shared-visualization/components"
};

const componentFiles = (directory: string): Record<string, string> => {
  if (!existsSync(`${src}/${directory}`)) {
    return {};
  }
  const entries = readdirSync(`${src}/${directory}`, { recursive: true, encoding: "utf-8" })
    .filter((file) => file.endsWith(".vue"))
    .map((file) => [file.replace(/^.*\//, "").replace(/\.vue$/, ""), file] as const);
  return Object.fromEntries(entries);
};

const mapped = (folder: string, project: string): Record<string, string> => {
  const map = JSON.parse(readFileSync(`${loader}/${folder}/mapping/${project}-imports-map.json`, "utf-8"));
  return Object.fromEntries(
    Object.entries(map.components as Record<string, { from: string }>)
      .map(([name, { from }]) => [name, from.replace(`@dative-gpi/${project}/components/`, "")])
  );
};

describe("auto-import maps", () => {
  for (const [project, directory] of Object.entries(projects)) {
    for (const folder of ["plugin", "dist"]) {
      it(`${folder}: ${project}`, () => {
        expect(mapped(folder, project)).toEqual(componentFiles(directory));
      });
    }
  }
});
