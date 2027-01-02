import { fileURLToPath } from "node:url";

import { afterAll, describe, expect, it } from "vitest";
import { ESLint, RuleTester } from "eslint";
import pluginVue from "eslint-plugin-vue";
import tseslint from "typescript-eslint";

// The rules of dev/eslint are plain JavaScript, and eslint 9.5 ships no types: this test is JavaScript too.
import noNativeControls from "../../dev/eslint/rules/eslint-plugin-no-native-controls.js";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;

// The parser of `.vue` files, as eslint-plugin-vue configures it for the repository.
const vueParser = pluginVue.configs["flat/base"].find(config => config.languageOptions?.parser != null).languageOptions.parser;

const ruleTester = new RuleTester({
  languageOptions: {
    parser: vueParser,
    parserOptions: { parser: tseslint.parser, sourceType: "module" }
  }
});

// A component of the lib: the rule reads the template of a `.vue` file only.
const component = (template) => ({ code: `<template>${template}</template>`, filename: "FSExample.vue" });

const DISABLE = "eslint-disable-next-line no-native-controls/no-native-controls";

ruleTester.run("no-native-controls", noNativeControls.rules["no-native-controls"], {
  valid: [
    component("<FSButton :label=\"label\" @click=\"onClick\" />"),
    component("<FSLink font=\"text-overline\" @click=\"onClear\">Clear</FSLink>"),
    // A component written in PascalCase is not the native element.
    component("<Button @click=\"onClick\" />"),
    component("<div class=\"fs-row\"><span>{{ label }}</span></div>"),
    // An SVG link is not an HTML control.
    component("<svg><a href=\"#shape\"><circle r=\"4\" /></a></svg>"),
    // A comment that allows an exception gives its reason after ` -- `.
    component(`<!-- ${DISABLE} -- The hidden file picker of the browser. --><FSButton />`),
    // A comment that disables every rule, without reason, is not this rule's business when it covers no native element.
    component("\n<!-- eslint-disable-next-line -->\n<FSButton />\n"),
    // Not a .vue file: nothing to check.
    { code: "const button = document.createElement(\"button\");", filename: "button.ts" }
  ],
  invalid: [
    { ...component("<button type=\"button\" class=\"fs-x\" @click=\"onClick\">Go</button>"), errors: [{ messageId: "nativeControl", data: { name: "button" } }] },
    { ...component("<input type=\"checkbox\" />"), errors: [{ messageId: "nativeControl", data: { name: "input" } }] },
    { ...component("<a href=\"/devices\">Devices</a>"), errors: [{ messageId: "nativeControl", data: { name: "a" } }] },
    { ...component("<select><option>One</option></select>"), errors: [{ messageId: "nativeControl", data: { name: "select" } }] },
    { ...component("<textarea />"), errors: [{ messageId: "nativeControl", data: { name: "textarea" } }] },
    // Inside a slot or a v-for, too.
    { ...component("<FSCard><template #default><button v-for=\"item in items\" :key=\"item\" /></template></FSCard>"), errors: [{ messageId: "nativeControl" }] },
    // An exception without its reason, whatever its form. RuleTester applies no comment directive: the element is
    // reported as well.
    { ...component(`<!-- ${DISABLE} --><FSButton />`), errors: [{ messageId: "missingReason" }] },
    { ...component("<!-- eslint-disable no-native-controls/no-native-controls --><FSButton />"), errors: [{ messageId: "missingReason" }] },
    { ...component("<FSButton /><!-- eslint-disable-line no-native-controls/no-native-controls -->"), errors: [{ messageId: "missingReason" }] },
    { ...component("\n<!-- eslint-disable-next-line -->\n<button />\n"), errors: [{ messageId: "missingReason", line: 2 }, { messageId: "nativeControl", line: 3 }] }
  ]
});

// The rule as the repository runs it (`npm run lint`): enabled on the components of src/ and the examples of the
// stories, where a comment with its reason allows an exception.
describe("no-native-controls in the configuration of the repository", () => {
  const root = fileURLToPath(new URL("../..", import.meta.url));
  const eslint = new ESLint({ cwd: root });
  const component = `${root}src/shared/foundation-shared-components/components/FSNativeControlProbe.vue`;
  const example = `${root}dev/storybook/src/stories/shared/examples/NativeControlProbe.vue`;

  const lint = async (template, filePath = component) => {
    const [result] = await eslint.lintText(`<template>\n  <div>\n${template}\n  </div>\n</template>\n`, { filePath });
    return result.messages.filter(message => message.ruleId === "no-native-controls/no-native-controls");
  };

  const BUTTON = "    <button\n      type=\"button\"\n    >\n      Go\n    </button>";
  const FILE_INPUT = "    <input\n      type=\"file\"\n    />";

  it("fails on a native button added to a component", async () => {
    const messages = await lint(BUTTON);
    expect(messages.map(message => [message.messageId, message.severity])).toEqual([["nativeControl", 2]]);
  }, 30000);

  it("fails on a native button added to an example of the stories", async () => {
    const messages = await lint(BUTTON, example);
    expect(messages.map(message => message.messageId)).toEqual(["nativeControl"]);
  }, 30000);

  it("accepts an exception that gives its reason", async () => {
    await expect(lint(`    <!-- ${DISABLE} -- The hidden file picker of the browser. -->\n${FILE_INPUT}`)).resolves.toEqual([]);
  }, 30000);

  it("refuses an exception without its reason", async () => {
    const messages = await lint(`    <!-- ${DISABLE} -->\n${FILE_INPUT}`);
    expect(messages.map(message => message.messageId)).toEqual(["missingReason"]);
  }, 30000);

  it("refuses a comment without reason that disables every rule of a native element", async () => {
    const messages = await lint(`    <!-- eslint-disable-next-line -->\n${FILE_INPUT}`);
    expect(messages.map(message => message.messageId)).toEqual(["missingReason"]);
  }, 30000);

  it("refuses an eslint-disable-line without reason", async () => {
    const messages = await lint("    <input type=\"file\" /> <!-- eslint-disable-line no-native-controls/no-native-controls -->");
    expect(messages.map(message => message.messageId)).toEqual(["missingReason"]);
  }, 30000);

  it("refuses an eslint-disable block without reason", async () => {
    const messages = await lint(`    <!-- eslint-disable no-native-controls/no-native-controls -->\n${FILE_INPUT}`);
    expect(messages.map(message => message.messageId)).toEqual(["missingReason"]);
  }, 30000);
});
