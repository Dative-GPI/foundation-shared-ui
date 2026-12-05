import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import { useConfirmEdit } from "../../src/shared/foundation-shared-components/composables/useConfirmEdit";

interface DateTime { date: number | null; time: number }

// Une date et une heure choisies dans un dialog, comme FSDateTimeField.
const setup = (initial: number | null) => {
  const modelValue = ref<number | null>(initial);
  const emit = vi.fn((value: number) => { modelValue.value = value; });
  const confirmEdit = useConfirmEdit<number, DateTime>({
    modelValue: () => modelValue.value,
    fromValue: (value) => value == null ? { date: null, time: 0 } : { date: value - value % 1000, time: value % 1000 },
    toValue: (parts) => parts.date == null ? null : parts.date + parts.time,
    emit
  });
  return { modelValue, emit, ...confirmEdit };
};

describe("useConfirmEdit", () => {
  it("emits nothing while the parts change", () => {
    const { emit, actualParts } = setup(5000);
    actualParts.value.time = 300;
    expect(emit).not.toHaveBeenCalled();
  });

  it("emits the value on save", () => {
    const { emit, actualParts, save } = setup(5000);
    actualParts.value.time = 300;
    expect(save()).toBe(true);
    expect(emit).toHaveBeenCalledWith(5300);
  });

  it("refuses to save while a required part is missing, without inventing it", () => {
    const { emit, actualParts, canSave, save } = setup(null);
    actualParts.value.time = 300;
    expect(canSave.value).toBe(false);
    expect(save()).toBe(false);
    expect(emit).not.toHaveBeenCalled();
  });

  it("forgets an abandoned edit when editing starts again", () => {
    const { actualParts, edit } = setup(5000);
    actualParts.value.time = 300;
    edit();
    expect(actualParts.value).toEqual({ date: 5000, time: 0 });
  });

  it("never changes the parent's object before saving", () => {
    const translations = ref([{ languageCode: "fr-FR", label: "Bonjour" }]);
    const emit = vi.fn();
    const { actualParts, edit } = useConfirmEdit<typeof translations.value, typeof translations.value>({
      modelValue: () => translations.value,
      fromValue: (value) => value ?? [],
      toValue: (parts) => parts,
      emit
    });
    edit();
    actualParts.value[0].label = "Bonjour !";
    actualParts.value.push({ languageCode: "en-US", label: "Hello" });
    expect(translations.value).toEqual([{ languageCode: "fr-FR", label: "Bonjour" }]);
  });

  it("emits a copy the next edit cannot change", () => {
    const translations = ref([{ languageCode: "fr-FR", label: "Bonjour" }]);
    const emit = vi.fn((value: typeof translations.value) => { translations.value = value; });
    const { actualParts, save } = useConfirmEdit<typeof translations.value, typeof translations.value>({
      modelValue: () => translations.value,
      fromValue: (value) => value ?? [],
      toValue: (parts) => parts,
      emit
    });
    save();
    actualParts.value[0].label = "Salut";
    expect(translations.value[0].label).toBe("Bonjour");
  });
});
