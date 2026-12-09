// Checks the story snippets of a Storybook build (`storybook build -o <dir>`): a story that renders an example SFC
// must have the SFC as its snippet (.storybook/exampleSnippets.ts), not `<Example />`. Fails when a Storybook upgrade
// changes the snippets or the `experimental_storyDocsProvider` hook.
// Usage: node scripts/check-example-snippets.mjs <storybook-static>
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CANARY = "shared-components-button--variations";
const EXAMPLE_TAG = /^<script lang="ts" setup>\nimport (\w+) from '\.{1,2}\/[^']+\.vue';\n<\/script>\n\n<template>\n {2}<\1 \/>\n<\/template>/;

const directory = join(process.argv[2] ?? "storybook-static", "services/core/story-docs");
const stories = readdirSync(directory)
  .filter((file) => file.endsWith(".json"))
  .flatMap((file) => Object.values(JSON.parse(readFileSync(join(directory, file), "utf-8")).components ?? {}))
  .flatMap((component) => Object.values(component.stories ?? {}));

const failures = stories
  .filter((story) => EXAMPLE_TAG.test(story.snippet ?? ""))
  .map((story) => `${story.id}: the snippet is the example's tag, not its source`);
const canary = stories.find((story) => story.id === CANARY);
if (!canary?.snippet?.startsWith("<template>")) {
  failures.push(`${CANARY}: expected the source of examples/ButtonVariations.vue, got ${JSON.stringify(canary?.snippet ?? canary?.warning)}`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Example snippets: OK (${stories.length} stories)`);
