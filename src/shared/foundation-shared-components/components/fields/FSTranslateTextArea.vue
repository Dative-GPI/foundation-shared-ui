<template>
  <FSTextArea
    :disabled="props.disabled"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  >
    <template
      v-for="(_, name) in $slots"
      v-slot:[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData"
      />
    </template>
    <template
      #append
    >
      <FSButton
        height="100%"
        style=""
        :prependIcon="props.buttonPrependIcon"
        :appendIcon="props.buttonAppendIcon"
        :variant="props.buttonVariant"
        :color="props.buttonColor"
        @click="dialog = true"
      /> 
      <slot
        name="append"
      />
    </template>
  </FSTextArea>
  <FSDialogSubmit
    :title="$tr('translate-text-area.title', 'Handle translations')"
    :submitButtonColor="props.buttonColor"
    @click:submitButton="onSubmit"
    v-model="dialog"
  >
    <template
      #body
    >
      <FSCol
        gap="32px"
      >
        <FSTextArea
          :label="$tr('ui.common.default-value', 'Default value')"
          :disabled="true"
          :rows="($attrs.rows as number)"
          :modelValue="props.modelValue"
        />
        <FSCol
          gap="20px"
        >
          <FSTextArea
            v-for="(language, index) in languages"
            :disabled="props.disabled"
            :key="index"
            :modelValue="getTranslation(language.code)"
            :rows="($attrs.rows as number)"
            @update:modelValue="setTranslation(language.code, $event)"
          >
            <template
              #label
            >
              <FSRow
                :wrap="false"
                align="center-left"
              >
                <FSSpan
                  font="text-overline"
                  :style="style"
                >
                  {{ $tr("translate-field.translate-in", "Translate in {0}", language.label) }}
                </FSSpan>
                <FSIcon>
                  {{ language.icon }}
                </FSIcon>
              </FSRow> 
            </template>
          </FSTextArea>
        </FSCol>
      </FSCol>
    </template>
  </FSDialogSubmit>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, type StyleValue, watch } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppLanguages } from "@dative-gpi/foundation-shared-services/composables";
import type { Translation } from "@dative-gpi/foundation-shared-components/models";

import { useColors, useConfirmEdit } from "../../composables";

import FSDialogSubmit from "../FSDialogSubmit.vue";
import FSTextArea from "./FSTextArea.vue";
import FSButton from "../FSButton.vue";
import FSIcon from "../FSIcon.vue";
import FSSpan from "../FSSpan.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSTranslateTextArea",
  components: {
    FSDialogSubmit,
    FSTextArea,
    FSButton,
    FSIcon,
    FSSpan,
    FSRow
  },
  props: {
    buttonPrependIcon: {
      type: String as PropType<string | null>,
      required: false,
      default: "mdi-translate"
    },
    buttonLabel: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    buttonAppendIcon: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    buttonVariant: {
      type: String as PropType<"standard" | "full" | "icon">,
      required: false,
      default: "standard"
    },
    modelValue: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    property: {
      type: String as PropType<string>,
      required: false,
      default: "label"
    },
    translations: {
      type: Array as PropType<Translation[]>,
      required: false,
      default: () => []
    },
    buttonColor: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Primary
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue", "update:translations"],
  setup(props, { emit }) {
    const { languages } = useAppLanguages();
    const { getColors } = useColors();
    
    const dialog = ref(false);

    // Modification confirmée : les traductions se modifient dans le dialog sur une copie, recopiée à chaque ouverture ; le parent ne
    // reçoit rien avant « Validate ».
    const { actualParts: actualTranslations, edit, save } = useConfirmEdit<Translation[], Translation[]>({
      modelValue: () => props.translations,
      fromValue: (value) => value ?? [],
      toValue: (parts) => parts,
      emit: (value) => emit("update:translations", value)
    });

    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-translate-field-color": lights.dark
        };
      }
      return {
        "--fs-translate-field-color": darks.base
      };
    });

    const getTranslation = (languageCode: string): string => {
      if (!actualTranslations.value) {
        return "";
      }
      const translation = actualTranslations.value.find((t) => t.languageCode === languageCode);
      if (!translation || !translation[props.property]) {
        return "";
      }
      return translation[props.property] ?? "";
    };

    const setTranslation = (languageCode: string, value: string): void => {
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

    const onSubmit = (): void => {
      dialog.value = false;
      if (!props.disabled) {
        save();
      }
    };

    watch(dialog, (open) => {
      if (open) {
        edit();
      }
    });

    return {
      props,
      actualTranslations,
      ColorEnum,
      languages,
      dialog,
      style,
      getTranslation,
      setTranslation,
      onSubmit
    };
  }
});
</script>