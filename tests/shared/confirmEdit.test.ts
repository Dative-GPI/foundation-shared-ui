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

describe("useConfirmEdit with rules", () => {
  const setupWithMax = (initial: number | null, max: number) => {
    const emit = vi.fn();
    const confirmEdit = useConfirmEdit<number, { value: number | null }>({
      modelValue: () => initial,
      fromValue: (value) => ({ value }),
      toValue: (parts) => parts.value,
      getMessages: (value) => value > max ? [`Max ${max}`] : [],
      emit
    });
    return { emit, ...confirmEdit };
  };

  it("refuses to save a value a rule rejects, and says why", () => {
    const { emit, actualParts, messages, canSave, save } = setupWithMax(5, 10);
    actualParts.value.value = 12;
    expect(messages.value).toEqual(["Max 10"]);
    expect(canSave.value).toBe(false);
    expect(save()).toBe(false);
    expect(emit).not.toHaveBeenCalled();
  });

  it("saves once the value follows the rules again", () => {
    const { emit, actualParts, messages, save } = setupWithMax(5, 10);
    actualParts.value.value = 12;
    actualParts.value.value = 8;
    expect(messages.value).toEqual([]);
    expect(save()).toBe(true);
    expect(emit).toHaveBeenCalledWith(8);
  });

  it("checks no rule without a value", () => {
    const getMessages = vi.fn(() => ["Required"]);
    const { messages } = useConfirmEdit<number, { value: number | null }>({
      modelValue: () => null,
      fromValue: (value) => ({ value }),
      toValue: (parts) => parts.value,
      getMessages,
      emit: vi.fn()
    });
    expect(messages.value).toEqual([]);
    expect(getMessages).not.toHaveBeenCalled();
  });
});
