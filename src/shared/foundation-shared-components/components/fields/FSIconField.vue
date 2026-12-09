<template>
  <FSCol
    :maxWidth="props.maxWidth"
    v-bind="rootAttrs($attrs)"
  >
    <FSTextField
      :label="props.label"
      :description="props.description"
      :hideHeader="props.hideHeader"
      :required="props.required"
      :disabled="props.disabled"
      :rules="props.rules"
      :messages="messages"
      :validateOn="validateOn"
      :validationValue="props.modelValue"
      :maxWidth="null"
      v-model="search"
      v-bind="innerAttrs($attrs)"
    >
      <template
        #append-inner
      >
        <FSIcon
          v-if="props.modelValue"
          size="l"
        >
          {{ props.modelValue }}
        </FSIcon>
        <slot
          name="append-inner"
        />
      </template>
    </FSTextField>
    <FSToggleSet
      ref="toggleSetRef"
      variant="slide"
      :buttonColor="props.buttonColor"
      :activeColor="props.activeColor"
      :modelValue="props.modelValue"
      :required="props.required"
      :disabled="props.disabled"
      :values="icons"
      @update:modelValue="$emit('update:modelValue', $event)"
    />
  </FSCol>
</template>

<script lang="ts">
import type { PropType, StyleValue } from "vue";
import { computed, defineComponent, ref, watch } from "vue";

import { Icons, sortByLevenshteinDistance, innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";
import { useColors, useRules } from "@dative-gpi/foundation-shared-components/composables";
import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import type { FSToggle } from "@dative-gpi/foundation-shared-components/models";

import FSToggleSet from "../FSToggleSet.vue";
import FSTextField from "./FSTextField.vue";
import FSIcon from "../FSIcon.vue";
import FSCol from "../FSCol.vue";

export default defineComponent({
  name: "FSIconField",
  inheritAttrs: false,
  components: {
    FSToggleSet,
    FSTextField,
    FSIcon,
    FSCol,
  },
  props: {
    label: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    description: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    preSelection: {
      type: Array as PropType<string[] | null>,
      required: false,
      default: null
    },
    buttonVariant: {
      type: String as PropType<"standard" | "full" | "icon">,
      required: false,
      default: "standard"
    },
    activeVariant: {
      type: String as PropType<"standard" | "full" | "icon">,
      required: false,
      default: "standard"
    },
    modelValue: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    buttonColor: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Light
    },
    activeColor: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Primary
    },
    hideHeader: {
      type: Boolean,
      required: false,
      default: false
    },
    required: {
      type: Boolean,
      required: false,
      default: false
    },
    rules: {
      type: Array as PropType<any[]>,
      required: false,
      default: () => []
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    },
    maxWidth: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: "600px"
    },
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { validateOn, getMessages } = useRules();
    const { getColors } = useColors();

    const errors = getColors(ColorEnum.Error);
    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const toggleSetRef = ref<HTMLElement | null>(null);
    const search = ref<string | null>(null);

    const style = computed((): StyleValue => {
      if (props.disabled) {
        return {
          "--fs-icon-field-color": lights.dark
        };
      }
      return {
        "--fs-icon-field-color"      : darks.base,
        "--fs-icon-field-error-color": errors.base
      };
    });

    const icons = computed((): FSToggle[] => {
      const result: FSToggle[] = [];
      if (!search.value || search.value.length < 3) {
        if (props.preSelection && props.preSelection.length) {
          result.push(...props.preSelection.map((icon: string) => ({
            id: icon,
            prependIcon: icon
          })));
        }
        else {
          result.push(...Icons.slice(0, 32).map((icon) => ({
            id: icon.name,
            prependIcon: icon.name
          })));
        }
      }
      else {
        const matchingIcons = Icons.filter((icon) => {
          return icon.fullText.toLowerCase().includes(search.value!.toLowerCase());
        }).sort((a, b) => sortByLevenshteinDistance(a.name, b.name, search.value!));
        result.push(...matchingIcons.slice(0, Math.min(32, matchingIcons.length)).map((icon) => ({
          id: icon.name,
          prependIcon: icon.name
        })));
      }
      if (props.modelValue) {
        const selectedIcon = result.find((icon) => icon.id === props.modelValue);
        if (selectedIcon) {
          result.splice(result.indexOf(selectedIcon), 1);
          result.unshift(selectedIcon);
        }
        else {
          result.unshift({
            id: props.modelValue,
            prependIcon: props.modelValue
          });
        }
      }
      return result;
    });

    const messages = computed((): string[] => getMessages(props.modelValue, props.rules));

    watch(() => props.modelValue, () => {
      if (toggleSetRef.value) {
        (toggleSetRef.value as any).goToStart();
      }
    });

    return {
      innerAttrs,
      rootAttrs,
      props,
      toggleSetRef,
      search,
      validateOn,
      messages,
      style,
      icons
    };
  }
})
</script>