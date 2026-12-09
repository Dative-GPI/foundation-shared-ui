import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

// Storybook's Vue snippet of a story that renders an example SFC (`render: () => h(ButtonVariations)`) is only
// `<ButtonVariations />`: it reads the story file, never the SFC. The SFC is the example, so it replaces the snippet
// that agents (MCP, manifests) and the Code panel show.
// `experimental_storyDocsProvider` is the preset hook that produces story snippets in docgen server mode.

// The snippet Storybook prints for `<Example />` rendered from `import Example from "./examples/Example.vue"`.
const EXAMPLE_TAG_SNIPPET = /^<script lang="ts" setup>\nimport (\w+) from '(\.{1,2}\/[^']+\.vue)';\n<\/script>\n\n<template>\n {2}<\1 \/>\n<\/template>\n?$/;

interface StoryDoc {
  snippet?: string;
  template?: unknown;
}

interface StoryDocsPayload {
  path: string;
  stories: Record<string, StoryDoc>;
}

interface StoryDocsProvider {
  extract: (input: unknown) => Promise<StoryDocsPayload | undefined>;
}

export const withExampleSnippets = <T extends StoryDocsProvider>(provider: T): T => ({
  ...provider,
  extract: async (input: unknown) => {
    const payload = await provider.extract(input);
    if (!payload?.stories) {
      return payload;
    }
    const storyFile = resolve(process.cwd(), payload.path);
    for (const story of Object.values(payload.stories)) {
      const match = story.snippet?.match(EXAMPLE_TAG_SNIPPET);
      if (match) {
        story.snippet = await readFile(resolve(dirname(storyFile), match[2]), "utf-8");
        // The template lets the snippet follow the controls: an example has none.
        delete story.template;
      }
    }
    return payload;
  }
});
