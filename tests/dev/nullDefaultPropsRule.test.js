import { afterAll, describe, it } from "vitest";
import { RuleTester } from "eslint";
import tseslint from "typescript-eslint";

// The rules of dev/eslint are plain JavaScript, and eslint 9.5 ships no types: this test is JavaScript too.
import nullDefaultProps from "../../dev/eslint/rules/eslint-plugin-null-default-props.js";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;

const ruleTester = new RuleTester({ languageOptions: { parser: tseslint.parser } });

const component = (prop) => `export default defineComponent({ props: { value: ${prop} } });`;

ruleTester.run("null-default-props", nullDefaultProps.rules["null-default-props"], {
  valid: [
    component("{ type: Object as PropType<GroupFilters | null>, required: false, default: null }"),
    component("{ type: [Function, null] as PropType<((id: string) => string) | null>, required: false, default: null }"),
    component("{ type: String as PropType<any>, required: false, default: null }"),
    component("{ type: Array as PropType<string[]>, required: false, default: () => [] }"),
    component("{ type: Object as PropType<DateTimeRange>, required: true }"),
    // Not props: an object literal elsewhere is left alone.
    "const options = { value: { type: String, default: null } };"
  ],
  invalid: [
    { code: component("{ type: Object as PropType<GroupFilters>, required: false, default: null }"), errors: [{ messageId: "missingNull" }] },
    { code: component("{ type: String, required: false, default: null }"), errors: [{ messageId: "missingNull" }] },
    { code: component("{ type: Function, required: false, default: null }"), errors: [{ messageId: "missingNull" }] },
    // A function returning null is not a nullable prop.
    { code: component("{ type: Function as PropType<(item: any) => string | null>, required: false, default: null }"), errors: [{ messageId: "missingNull" }] },
    { code: component("{ type: Object, required: false, default: () => null }"), errors: [{ messageId: "missingNull" }] },
    { code: "export const textFieldPropsDefinition = { messages: { type: Array as PropType<string[]>, required: false, default: null } };", errors: [{ messageId: "missingNull" }] }
  ]
});
