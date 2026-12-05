<template>
  <FSCol>
    <template
      v-if="isExtraSmall"
    >
      <FSTextField
        class="fs-date-field"
        :label="props.label"
        :description="props.description"
        :color="props.color"
        :hideHeader="props.hideHeader"
        :required="props.required"
        :disabled="props.disabled"
        :readonly="true"
        :rules="props.rules"
        :messages="messages"
        :validateOn="validateOn"
        :validationValue="props.modelValue"
        :modelValue="epochToLongDateFormat(props.modelValue)"
        @update:modelValue="onClear"
        @click="openMobileOverlay"
      >
        <template
          #prepend-inner
        >
          <slot
            name="prepend-inner"
          >
            <FSButton
              variant="icon"
              icon="mdi-calendar"
              :disabled="props.disabled"
              :color="ColorEnum.Dark"
              @click="openMobileOverlay"
            />
          </slot>
        </template>
        <template
          v-for="(_, name) in $slots"
          v-slot:[name]="slotData"
        >
          <slot
            :name="name"
            v-bind="slotData"
          />
        </template>
      </FSTextField>
      <FSDialogMenu
        v-model="dialog"
      >
        <template
          #body
        >
          <FSCol
            width="hug"
          >
            <FSCalendar
              :color="props.color"
              v-model="actualParts.date"
            />
            <FSButton
              width="100%"
              :color="props.color"
              :label="$tr('ui.common.validate', 'Validate')"
              :disabled="!canCommit"
              @click="onSubmit"
            />
          </FSCol>
        </template>
      </FSDialogMenu>
    </template>
    <template
      v-else
    >
      <FSMenu
        min-width="300px"
        :closeOnContentClick="false"
        :modelValue="menu && !props.disabled"
        @update:modelValue="menu = $event"
      >
        <template
          #activator="{ props: activatorProps }"
        >
          <FSTextField
            class="fs-date-field"
            :label="props.label"
            :description="props.description"
            :color="props.color"
            :hideHeader="props.hideHeader"
            :required="props.required"
            :disabled="props.disabled"
            :readonly="true"
            :rules="props.rules"
            :messages="messages"
            :validateOn="validateOn"
            :validationValue="props.modelValue"
            :modelValue="epochToLongDateFormat(props.modelValue)"
            @update:modelValue="onClear"
            v-bind="activatorProps"
          >
            <template
              #prepend-inner
            >
              <slot
                name="prepend-inner"
              >
                <FSButton
                  variant="icon"
                  icon="mdi-calendar"
                  :disabled="props.disabled"
                  :color="ColorEnum.Dark"
                />
              </slot>
            </template>
            <template
              v-for="(_, name) in $slots"
              v-slot:[name]="slotData"
            >
              <slot
                :name="name"
                v-bind="slotData"
              />
            </template>
          </FSTextField>
        </template>
        <FSCard
          padding="8px"
          :elevation="true"
          :border="false"
        >
          <FSCol
            width="hug"
          >
            <FSCalendar
              :color="props.color"
              v-model="actualParts.date"
            />
            <FSButton
              width="100%"
              :color="props.color"
              :label="$tr('ui.common.validate', 'Validate')"
              :disabled="!canCommit"
              @click="onSubmit"
            />
          </FSCol>
        </FSCard>
      </FSMenu>
    </template>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";

import { useBreakpoints, useRules, useTransaction } from "@dative-gpi/foundation-shared-components/composables";
import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";

import FSDialogMenu from "../FSDialogMenu.vue";
import FSTextField from "./FSTextField.vue";
import FSCalendar from "../FSCalendar.vue";
import FSButton from "../FSButton.vue";
import FSCard from "../FSCard.vue";
import FSMenu from "../FSMenu.vue";
import FSCol from "../FSCol.vue";

export default defineComponent({
  name: "FSDateField",
  components: {
    FSDialogMenu,
    FSTextField,
    FSCalendar,
    FSButton,
    FSCard,
    FSMenu,
    FSCol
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
    modelValue: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    },
    color: {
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
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { epochToLongDateFormat } = useDateFormat();
    const { validateOn, getMessages} = useRules();
    const { isExtraSmall } = useBreakpoints();

    const dialog = ref(false);
    const menu = ref(false);

    // Transaction : la date se choisit dans le menu (ou le dialog sur mobile) sur une copie, reprise de la valeur à chaque
    // ouverture ; le parent ne reçoit rien avant « Validate ».
    const { actualParts, canCommit, begin, commit } = useTransaction<number, { date: number | null }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ date: value }),
      toValue: (parts) => parts.date,
      emit: (value) => emit("update:modelValue", value)
    });

    const messages = computed((): string[] => getMessages(props.modelValue, props.rules));

    const openMobileOverlay = () => {
      if (props.disabled) {
        return;
      }
      dialog.value = true;
    };

    const onClear = (): void => {
      emit("update:modelValue", null);
    };

    const onSubmit = (): void => {
      if (commit()) {
        dialog.value = false;
        menu.value = false;
      }
    };

    watch([menu, dialog], (): void => {
      if (menu.value || dialog.value) {
        begin();
      }
    });

    return {
      props,
      isExtraSmall,
      validateOn,
      ColorEnum,
      actualParts,
      canCommit,
      messages,
      dialog,
      menu,
      epochToLongDateFormat,
      openMobileOverlay,
      onSubmit,
      onClear
    };
  }
});
</script>