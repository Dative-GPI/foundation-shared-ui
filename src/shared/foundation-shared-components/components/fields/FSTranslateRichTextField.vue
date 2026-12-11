<template>
  <FSCol
    v-if="props.translationsExpanded"
  >
    <FSCol
      gap="16px"
    >
      <FSRichTextField
        :disabled="true"
        :label="$tr('ui.common.default-value', 'Default value')"
        :modelValue="props.modelValue"
        v-bind="$attrs"
      />
      <FSRichTextField
        v-for="(language, index) in languages"
        :disabled="props.disabled"
        :key="index"
        :modelValue="getTranslation(language.code)"
        @update:modelValue="setTranslation(language.code, $event)"
        v-bind="$attrs"
      >
        <template
          #label
        >
          <FSRow
            :wrap="false"
            align="center-left"
          >
            <FSSpan
              class="fs-translate-field-label"
              font="text-overline"
            >
              {{ $tr('translate-rich-text-field.translate-in', 'Translate in {0}', language.label) }}
            </FSSpan>
            <FSIcon>
              {{ language.icon }}
            </FSIcon>
          </FSRow>
        </template>
      </FSRichTextField>
    </FSCol>
    <FSRow
      :wrap="false"
    >
      <FSButtonCancelLabel
        prependIcon="mdi-cancel"
        width="100%"
        @click="onCancelTranslations"
      />
      <FSButton
        v-if="!props.disabled"
        prependIcon="mdi-check"
        color="primary"
        width="100%"
        :label="$tr('translate-rich-text-field.validate', 'Validate translations')"
        @click="onSubmitTranslations"
      />
    </FSRow>
  </FSCol>
  <FSRichTextField
    v-else
    :disabled="props.disabled"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  >
    <template
      #append-inner
    >
      <FSButton
        prependIcon="mdi-translate"
        color="primary"
        width="100%"
        :label="$tr('translate-rich-text-field.manage-translations', 'Manage translations')"
        @click="() => $emit('update:translationsExpanded', true)"
      />
    </template>
  </FSRichTextField>
</template>

<script lang="ts">
import { defineComponent, type PropType, watch } from "vue";

import { useAppLanguages } from "@dative-gpi/foundation-shared-services/composables";

import { useConfirmEdit } from "../../composables";
import { emptyLexicalState } from "../../utils";

import FSButtonCancelLabel from "../buttons/FSButtonCancelLabel.vue";
import FSRichTextField from "./FSRichTextField.vue";
import FSButton from "../FSButton.vue";
import FSIcon from "../FSIcon.vue";
import FSSpan from "../FSSpan.vue";
import FSCol from "../FSCol.vue";
import FSRow from "../FSRow.vue";

interface RichTextTranslation {
  languageCode: string;
  [key: string]: string | object | null;
}

export default defineComponent({
  name: "FSTranslateRichTextField",
  components: {
    FSButtonCancelLabel,
    FSRichTextField,
    FSButton,
    FSIcon,
    FSSpan,
    FSCol,
    FSRow
  },
  props: {
    translationsExpanded: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    modelValue: {
      type: [Object, String] as PropType<{ [key: string]: any } | string | null>,
      required: false,
      default: null
    },
    translations: {
      type: Array as PropType<RichTextTranslation[]>,
      required: false,
      default: () => []
    },
    property: {
      type: String as PropType<string>,
      required: false,
      default: "label"
    }
  },
  emits: ["update:translationsExpanded", "update:modelValue", "update:translations"],
  setup(props, { emit }) {
    const { languages } = useAppLanguages();

    // Modification confirmée : les traductions se modifient sur une copie, reprise des traductions du parent à chaque ouverture
    // (`translationsExpanded`) ; le parent ne reçoit rien avant « Validate translations ». Un texte reçu en objet
    // (état Lexical) est édité en chaîne.
    const { actualParts: actualTranslations, edit, save } = useConfirmEdit<RichTextTranslation[], RichTextTranslation[]>({
      modelValue: () => props.translations,
      fromValue: (value) => (value ?? []).map((translation) => {
        const text = translation[props.property];
        return text == null || typeof text === "string" ? translation : { ...translation, [props.property]: JSON.stringify(text) };
      }),
      toValue: (parts) => parts,
      emit: (value) => emit("update:translations", value)
    });

    const getTranslation = (languageCode: string): string | object => {
      if (!actualTranslations.value) {
        return emptyLexicalState;
      }
      const translation = actualTranslations.value.find((t) => t.languageCode === languageCode);
      if (!translation || !translation[props.property]) {
        return emptyLexicalState;
      }
      return translation[props.property]!;
    };

    const setTranslation = (languageCode: string, value: string | null): void => {
      if (!actualTranslations.value) {
        actualTranslations.value = [{
          languageCode,
          [props.property]: value
        }]
        return;
      }
      const translation = actualTranslations.value.find((t) => t.languageCode === languageCode);
      if (translation) {
        translation[props.property] = value;
      }
      else {
        actualTranslations.value.push({
          languageCode,
          [props.property]: value
        });
      }
    };

    const onSubmitTranslations = (): void => {
      if (!props.disabled) {
        save();
      }
      emit("update:translationsExpanded", false);
    };

    const onCancelTranslations  = (): void => {
      emit("update:translationsExpanded", false);
    };

    watch(() => props.translationsExpanded, (expanded) => {
      if (expanded) {
        edit();
      }
    });

    return {
      props,
      languages,
      onCancelTranslations,
      onSubmitTranslations,
      getTranslation,
      setTranslation
    };
  }
});
</script>