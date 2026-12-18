import { fileURLToPath } from "node:url";

import { afterAll, describe, expect, it } from "vitest";
import { ESLint, RuleTester } from "eslint";
import tseslint from "typescript-eslint";
import vueParser from "vue-eslint-parser";

// The rules of dev/eslint are plain JavaScript, and eslint 9.5 ships no types: this test is JavaScript too.
import noNativeControls from "../../dev/eslint/rules/eslint-plugin-no-native-controls.js";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;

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
    // An exception without its reason.
    { ...component(`<!-- ${DISABLE} --><FSButton />`), errors: [{ messageId: "missingReason" }] },
    { ...component("<!-- eslint-disable no-native-controls/no-native-controls --><FSButton />"), errors: [{ messageId: "missingReason" }] }
  ]
});

// The rule as the repository runs it (`npm run lint`): enabled on the components of src/, where a comment with its
// reason allows an exception.
describe("no-native-controls in the configuration of the repository", () => {
  const root = fileURLToPath(new URL("../..", import.meta.url));
  const eslint = new ESLint({ cwd: root });
  const filePath = `${root}src/shared/foundation-shared-components/components/FSNativeControlProbe.vue`;

  const lint = async (template) => {
    const [result] = await eslint.lintText(`<template>\n  <div>\n${template}\n  </div>\n</template>\n`, { filePath });
    return result.messages.filter(message => message.ruleId === "no-native-controls/no-native-controls");
  };

  it("fails on a native button added to a component", async () => {
    const messages = await lint("    <button\n      type=\"button\"\n    >\n      Go\n    </button>");
    expect(messages).toHaveLength(1);
    expect(messages[0].severity).toBe(2);
  }, 30000);

  it("accepts an exception that gives its reason", async () => {
    await expect(lint(`    <!-- ${DISABLE} -- The hidden file picker of the browser. -->\n    <input\n      type="file"\n    />`)).resolves.toEqual([]);
  }, 30000);

  it("refuses an exception without its reason", async () => {
    const messages = await lint(`    <!-- ${DISABLE} -->\n    <input\n      type="file"\n    />`);
    expect(messages.map(message => message.messageId)).toEqual(["missingReason"]);
  }, 30000);
});
