import { describe, expect, it, vi } from "vitest";
import { nextTick, ref } from "vue";

import { useCompositeValue } from "../../src/shared/foundation-shared-components/composables/useCompositeValue";

interface TimeStep { value: number; unit: string }
interface Parts { value: number | null; unit: string }

// Un champ « nombre + unité », comme FSTimeStepField, dont le parent recopie chaque valeur émise (v-model).
const setup = (initial: TimeStep | null) => {
  const modelValue = ref<TimeStep | null>(initial);
  const emit = vi.fn((value: TimeStep | null) => { modelValue.value = value; });
  const field = useCompositeValue<TimeStep, Parts>({
    modelValue: () => modelValue.value,
    fromValue: (value) => ({ value: value?.value ?? null, unit: value?.unit ?? "second" }),
    toValue: (parts) => parts.value == null ? null : { value: parts.value, unit: parts.unit },
    emit
  });
  return { modelValue, emit, ...field };
};

describe("useCompositeValue", () => {
  it("shows the parts of the parent's value", () => {
    const { actualParts } = setup({ value: 3, unit: "day" });
    expect(actualParts.value).toEqual({ value: 3, unit: "day" });
  });

  it("emits the whole value when every required part is set", async () => {
    const { emit, update } = setup({ value: 3, unit: "day" });
    await update({ value: 5 });
    expect(emit).toHaveBeenLastCalledWith({ value: 5, unit: "day" });
  });

  it("emits null when a required part is emptied, and keeps the other parts (dirty)", async () => {
    const { emit, update, actualParts } = setup({ value: 3, unit: "day" });
    await update({ value: null });
    await nextTick();
    expect(emit).toHaveBeenLastCalledWith(null);
    expect(actualParts.value).toEqual({ value: null, unit: "day" });
  });

  it("does not emit again a value it already emitted", async () => {
    const { emit, update, actualParts } = setup(null);
    await update({ unit: "day" });
    expect(emit).not.toHaveBeenCalled();
    expect(actualParts.value).toEqual({ value: null, unit: "day" });
    await update({ value: 2 });
    expect(emit).toHaveBeenCalledTimes(1);
    expect(emit).toHaveBeenLastCalledWith({ value: 2, unit: "day" });
  });

  it("resets the parts from a value the parent changes itself", async () => {
    const { modelValue, update, actualParts } = setup({ value: 3, unit: "day" });
    await update({ value: null });
    modelValue.value = { value: 1, unit: "hour" };
    await nextTick();
    expect(actualParts.value).toEqual({ value: 1, unit: "hour" });
    modelValue.value = null;
    await nextTick();
    expect(actualParts.value).toEqual({ value: null, unit: "second" });
  });

  it("emits only the result of the last update when the value is computed asynchronously", async () => {
    const modelValue = ref<string | null>(null);
    const emit = vi.fn();
    const resolvers: ((value: string) => void)[] = [];
    const { update } = useCompositeValue<string, { query: string | null }>({
      modelValue: () => modelValue.value,
      fromValue: () => ({ query: null }),
      toValue: (parts) => new Promise<string>((resolve) => resolvers.push(() => resolve(`address of ${parts.query}`))),
      emit
    });
    const first = update({ query: "a" });
    const second = update({ query: "b" });
    resolvers[1]("");
    resolvers[0]("");
    await Promise.all([first, second]);
    expect(emit).toHaveBeenCalledTimes(1);
    expect(emit).toHaveBeenLastCalledWith("address of b");
  });
});
