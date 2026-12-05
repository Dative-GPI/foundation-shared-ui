import { describe, expectTypeOf, it } from "vitest";

import type FSNumberField from "@dative-gpi/foundation-shared-components/components/fields/FSNumberField.vue";
import type FSPasswordField from "@dative-gpi/foundation-shared-components/components/fields/FSPasswordField.vue";
import type FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import type FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";
import type FSTranslateField from "@dative-gpi/foundation-shared-components/components/fields/FSTranslateField.vue";

// Public props as a consumer's template (and the documentation served to agents) sees them.
type PropsOf<T extends abstract new (...args: any) => any> = InstanceType<T>["$props"];

// The props of `U` that `T` does not declare. Needed on top of an assignability check, which an object with
// extra keys passes.
type Missing<T extends abstract new (...args: any) => any, U> = Exclude<keyof U, keyof PropsOf<T>>;

// The props an FSTextField wrapper passes through to it, as a consumer writes them.
interface TextFieldUsage {
  label: string | null;
  description: string | null;
  hideHeader: boolean;
  required: boolean;
  rules: any[];
  messages: string[];
  clearable: boolean;
  disabled: boolean;
}

// The events an FSTextField wrapper relays from it, as a consumer listens to them (`@click`, `@keydown.enter`…).
interface TextFieldListeners {
  onClick: (event: MouseEvent) => void;
  onKeydown: (event: KeyboardEvent) => void;
  onKeypress: (event: KeyboardEvent) => void;
  "onClick:appendInner": (event: MouseEvent) => void;
}

describe("a component that wraps another declares the props it passes through", () => {
  it("FSTextField", () => {
    expectTypeOf<Missing<typeof FSTextField, TextFieldUsage>>().toBeNever();
    expectTypeOf<TextFieldUsage>().toExtend<PropsOf<typeof FSTextField>>();
  });

  it("FSNumberField keeps a number as its value", () => {
    expectTypeOf<Missing<typeof FSNumberField, TextFieldUsage & { modelValue: number | null }>>().toBeNever();
    expectTypeOf<TextFieldUsage & { modelValue: number | null }>().toExtend<PropsOf<typeof FSNumberField>>();
    expectTypeOf<{ modelValue: string }>().not.toExtend<PropsOf<typeof FSNumberField>>();
  });

  it("FSPasswordField", () => {
    expectTypeOf<Missing<typeof FSPasswordField, TextFieldUsage>>().toBeNever();
    expectTypeOf<TextFieldUsage>().toExtend<PropsOf<typeof FSPasswordField>>();
  });

  it("FSSearchField", () => {
    expectTypeOf<Missing<typeof FSSearchField, TextFieldUsage & { placeholder: string | null }>>().toBeNever();
    expectTypeOf<TextFieldUsage & { placeholder: string | null }>().toExtend<PropsOf<typeof FSSearchField>>();
  });

  it("FSTranslateField", () => {
    expectTypeOf<Missing<typeof FSTranslateField, TextFieldUsage & { buttonLabel: string | null }>>().toBeNever();
    expectTypeOf<TextFieldUsage & { buttonLabel: string | null }>().toExtend<PropsOf<typeof FSTranslateField>>();
  });
});

describe("a component that wraps another declares the events it relays", () => {
  it("FSTextField", () => {
    expectTypeOf<Missing<typeof FSTextField, TextFieldListeners>>().toBeNever();
    expectTypeOf<TextFieldListeners>().toExtend<PropsOf<typeof FSTextField>>();
  });

  it("FSNumberField, whose value is a number", () => {
    expectTypeOf<Missing<typeof FSNumberField, TextFieldListeners>>().toBeNever();
    expectTypeOf<TextFieldListeners & { "onUpdate:modelValue": (value: number | null) => void }>()
      .toExtend<PropsOf<typeof FSNumberField>>();
  });

  it("FSPasswordField", () => {
    expectTypeOf<Missing<typeof FSPasswordField, TextFieldListeners>>().toBeNever();
    expectTypeOf<TextFieldListeners>().toExtend<PropsOf<typeof FSPasswordField>>();
  });

  it("FSSearchField", () => {
    expectTypeOf<Missing<typeof FSSearchField, TextFieldListeners>>().toBeNever();
    expectTypeOf<TextFieldListeners>().toExtend<PropsOf<typeof FSSearchField>>();
  });

  it("FSTranslateField", () => {
    expectTypeOf<Missing<typeof FSTranslateField, TextFieldListeners>>().toBeNever();
    expectTypeOf<TextFieldListeners>().toExtend<PropsOf<typeof FSTranslateField>>();
  });
});
