<template>
  <FSTextField
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="{ ...textFieldProps, ...$attrs }"
    v-on="textFieldListeners"
  >
    <template
      v-for="(_, name) in slots"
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
        :prependIcon="props.buttonPrependIcon"
        :appendIcon="props.buttonAppendIcon"
        :variant="props.buttonVariant"
        :color="props.buttonColor"
        :label="props.buttonLabel"
        @click="dialog = true"
      />
      <slot
        name="append"
      />
    </template>
  </FSTextField>
  <FSDialogSubmit
    :title="$tr('translate-field.title', 'Handle translations')"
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
        <FSTextField
          :label="$tr('ui.common.default-value', 'Default value')"
          :disabled="true"
          :modelValue="props.modelValue"
        />
        <FSCol
          gap="16px"
        >
          <FSTextField
            v-for="(language, index) in languages"
            :disabled="props.disabled"
            :key="index"
            :modelValue="getTranslation(language.code)"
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
                  class="fs-translate-field-label"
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
          </FSTextField>
        </FSCol>
      </FSCol>
    </template>
  </FSDialogSubmit>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, type StyleValue, watch } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppLanguages } from "@dative-gpi/foundation-shared-services/composables";

import { useColors, useSlots, useConfirmEdit } from "../../composables";
import { omitEmits, omitProps, pickProps, relayEmits } from "@dative-gpi/foundation-shared-components/utils";

import { textFieldEmitsDefinition, textFieldPropsDefinition } from "./textFieldDefinition";

import FSDialogSubmit from "../FSDialogSubmit.vue";
import FSTextField from "./FSTextField.vue";
import FSButton from "../FSButton.vue";
import FSIcon from "../FSIcon.vue";
import FSSpan from "../FSSpan.vue";
import FSRow from "../FSRow.vue";
import type { Translation } from "@dative-gpi/foundation-shared-components/models";

// Transmises au champ principal ; la racine est un fragment (champ + dialog), d'où `$attrs` explicite.
const textFieldForwardedProps = omitProps(textFieldPropsDefinition, ["modelValue"]);
const textFieldForwardedEmits = omitEmits(textFieldEmitsDefinition, ["update:modelValue"]);

export default defineComponent({
  name: "FSTranslateField",
  components: {
    FSDialogSubmit,
    FSTextField,
    FSButton,
    FSIcon,
    FSSpan,
    FSRow
  },
  props: {
    ...textFieldPropsDefinition,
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
    }
  },
  emits: {
    ...textFieldEmitsDefinition,
    "update:translations": (value: Translation[]) => Array.isArray(value)
  },
  setup(props, { emit }) {
    const { languages } = useAppLanguages();
    const { getColors } = useColors();
    const { slots } = useSlots();

    delete slots.append;
    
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

    const textFieldProps = computed(() => pickProps(props, textFieldForwardedProps));
    const textFieldListeners = relayEmits(emit, textFieldForwardedEmits);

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

    // Effacée (bouton d'effacement : `null`), une traduction redevient "" : une traduction est une chaîne.
    const setTranslation = (languageCode: string, newValue: string | null): void => {
      const value = newValue ?? "";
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
      textFieldProps,
      textFieldListeners,
      props,
      actualTranslations,
      ColorEnum,
      languages,
      dialog,
      slots,
      style,
      getTranslation,
      setTranslation,
      onSubmit
    };
  }
});
</script>