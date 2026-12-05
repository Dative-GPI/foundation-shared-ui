import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import { useTransaction } from "../../src/shared/foundation-shared-components/composables/useTransaction";

interface DateTime { date: number | null; time: number }

// Une date et une heure choisies dans un dialog, comme FSDateTimeField.
const setup = (initial: number | null) => {
  const modelValue = ref<number | null>(initial);
  const emit = vi.fn((value: number) => { modelValue.value = value; });
  const transaction = useTransaction<number, DateTime>({
    modelValue: () => modelValue.value,
    fromValue: (value) => value == null ? { date: null, time: 0 } : { date: value - value % 1000, time: value % 1000 },
    toValue: (parts) => parts.date == null ? null : parts.date + parts.time,
    emit
  });
  return { modelValue, emit, ...transaction };
};

describe("useTransaction", () => {
  it("emits nothing while the parts change", () => {
    const { emit, actualParts } = setup(5000);
    actualParts.value.time = 300;
    expect(emit).not.toHaveBeenCalled();
  });

  it("emits the value on commit", () => {
    const { emit, actualParts, commit } = setup(5000);
    actualParts.value.time = 300;
    expect(commit()).toBe(true);
    expect(emit).toHaveBeenCalledWith(5300);
  });

  it("refuses to commit while a required part is missing, without inventing it", () => {
    const { emit, actualParts, canCommit, commit } = setup(null);
    actualParts.value.time = 300;
    expect(canCommit.value).toBe(false);
    expect(commit()).toBe(false);
    expect(emit).not.toHaveBeenCalled();
  });

  it("forgets an abandoned edit when it begins again", () => {
    const { actualParts, begin } = setup(5000);
    actualParts.value.time = 300;
    begin();
    expect(actualParts.value).toEqual({ date: 5000, time: 0 });
  });

  it("never changes the parent's object before the commit", () => {
    const translations = ref([{ languageCode: "fr-FR", label: "Bonjour" }]);
    const emit = vi.fn();
    const { actualParts, begin } = useTransaction<typeof translations.value, typeof translations.value>({
      modelValue: () => translations.value,
      fromValue: (value) => value ?? [],
      toValue: (parts) => parts,
      emit
    });
    begin();
    actualParts.value[0].label = "Bonjour !";
    actualParts.value.push({ languageCode: "en-US", label: "Hello" });
    expect(translations.value).toEqual([{ languageCode: "fr-FR", label: "Bonjour" }]);
  });

  it("emits a copy the next transaction cannot change", () => {
    const translations = ref([{ languageCode: "fr-FR", label: "Bonjour" }]);
    const emit = vi.fn((value: typeof translations.value) => { translations.value = value; });
    const { actualParts, commit } = useTransaction<typeof translations.value, typeof translations.value>({
      modelValue: () => translations.value,
      fromValue: (value) => value ?? [],
      toValue: (parts) => parts,
      emit
    });
    commit();
    actualParts.value[0].label = "Salut";
    expect(translations.value[0].label).toBe("Bonjour");
  });
});
