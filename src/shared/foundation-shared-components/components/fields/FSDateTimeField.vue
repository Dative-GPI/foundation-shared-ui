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
        :modelValue="epochToLongTimeFormat(props.modelValue)"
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
          <FSWindow
            :modelValue="tabs"
          >
            <FSCol
              width="hug"
              :value="0"
            >
              <FSCalendar
                :color="props.color"
                v-model="actualParts.date"
              />
              <FSButton
                width="100%"
                :color="props.color"
                :label="$tr('ui.common.validate', 'Validate')"
                :disabled="!hasDate"
                @click="tabs++"
              />
            </FSCol>
            <FSCol
              width="hug"
              :value="1"
            >
              <FSForm
                ref="formRef"
                @submit="onSubmit"
                v-model="validForm"
              >
                <FSCol
                  width="hug"
                >
                  <FSBaseField
                    :label="props.label"
                    :required="props.required"
                    :hideHeader="validForm !== false"
                    :rules="props.rules"
                    :validationValue="actualValue"
                  >
                    <FSClock
                      :color="props.color"
                      v-model="actualParts.time"
                    />
                  </FSBaseField>
                  <FSButton
                    type="submit"
                    width="100%"
                    :color="props.color"
                    :label="$tr('ui.common.validate', 'Validate')"
                    :disabled="!canSave || validForm === false"
                  />
                </FSCol>
              </FSForm>
            </FSCol>
          </FSWindow>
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
            :modelValue="epochToLongTimeFormat(props.modelValue)"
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
        <FSWindow
          :modelValue="tabs"
        >
          <FSCard
            padding="8px"
            :elevation="true"
            :border="false"
            :value="0"
          >
            <FSCol
              width="fill"
            >
              <FSCalendar
                :color="props.color"
                v-model="actualParts.date"
              />
              <FSButton
                width="100%"
                :color="props.color"
                :label="$tr('ui.common.validate', 'Validate')"
                :disabled="!hasDate"
                @click="tabs++"
              />
            </FSCol>
          </FSCard>
          <FSCard
            padding="8px"
            :elevation="true"
            :border="false"
            :value="1"
          >
            <FSCol
              width="hug"
            >
              <FSForm
                ref="formRef"
                @submit="onSubmit"
                v-model="validForm"
              >
                <FSCol
                  width="hug"
                >
                  <FSBaseField
                    :label="props.label"
                    :required="props.required"
                    :hideHeader="validForm !== false"
                    :rules="props.rules"
                    :validationValue="actualValue"
                  >
                    <FSClock
                      :color="props.color"
                      v-model="actualParts.time"
                    />
                  </FSBaseField>
                  <FSButton
                    type="submit"
                    width="100%"
                    :color="props.color"
                    :label="$tr('ui.common.validate', 'Validate')"
                    :disabled="!canSave || validForm === false"
                  />
                </FSCol>
              </FSForm>
            </FSCol>
          </FSCard>
        </FSWindow>
      </FSMenu>
    </template>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";

import { useBreakpoints, useRules, useConfirmEdit } from "@dative-gpi/foundation-shared-components/composables";
import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppTimeZone, useDateFormat } from "@dative-gpi/foundation-shared-services/composables";

import FSDialogMenu from "../FSDialogMenu.vue";
import FSForm from "../FSForm.vue";
import FSBaseField from "./FSBaseField.vue";
import FSTextField from "./FSTextField.vue";
import FSCalendar from "../FSCalendar.vue";
import FSWindow from "../FSWindow.vue";
import FSButton from "../FSButton.vue";
import FSClock from "../FSClock.vue";
import FSCard from "../FSCard.vue";
import FSMenu from "../FSMenu.vue";
import FSCol from "../FSCol.vue";

export default defineComponent({
  name: "FSDateTimeField",
  components: {
    FSBaseField,
    FSDialogMenu,
    FSForm,
    FSTextField,
    FSCalendar,
    FSWindow,
    FSButton,
    FSClock,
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
    const { getUserOffset } = useAppTimeZone();
    const { epochToLongTimeFormat } = useDateFormat();
    const { validateOn, getMessages } = useRules();
    const { isExtraSmall } = useBreakpoints();

    const formRef = ref<InstanceType<typeof FSForm> | null>(null);
    // `null` avant la première vérification. Après une soumission refusée (`false`), le message s'affiche et « Validate » reste
    // désactivé tant que la saisie n'est pas valide.
    const validForm = ref<boolean | null>(null);
    const dialog = ref(false);
    const menu = ref(false);
    const tabs = ref(0);

    // Modification confirmée : la date puis l'heure se choisissent dans le menu (ou le dialog sur mobile) sur une copie, reprise de
    // la valeur à chaque ouverture ; le parent ne reçoit rien avant « Validate », désactivé tant qu'aucune date n'est
    // choisie (l'heure seule ne donne pas de date).
    const { actualParts, actualValue, canSave, edit, save } = useConfirmEdit<number, { date: number | null, time: number }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => {
        if (value == null) {
          return { date: null, time: 0 };
        }
        // FSClock donne des heures et minutes sans fuseau : l'heure est celle du fuseau de l'utilisateur.
        const time = Math.floor((value + getUserOffset(value)) % (24 * 60 * 60 * 1000));
        return { date: value - time, time };
      },
      toValue: (parts) => parts.date == null ? null : parts.date + parts.time,
      emit: (value) => emit("update:modelValue", value)
    });

    // L'heure se choisit après la date : les règles, qui portent sur la date et l'heure, se vérifient à l'heure.
    const hasDate = computed((): boolean => actualParts.value.date != null);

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

    const onSubmit = (valid: boolean): void => {
      if (valid && save()) {
        dialog.value = false;
        menu.value = false;
      }
    };

    watch([menu, dialog], (): void => {
      if (menu.value || dialog.value) {
        edit();
        formRef.value?.resetValidation();
        validForm.value = null;
        return;
      }
      setTimeout(() => tabs.value = 0, 290);
    });

    return {
      props,
      isExtraSmall,
      validateOn,
      ColorEnum,
      actualParts,
      actualValue,
      formRef,
      validForm,
      hasDate,
      canSave,
      messages,
      dialog,
      menu,
      tabs,
      epochToLongTimeFormat,
      openMobileOverlay,
      onSubmit,
      onClear
    };
  }
});
</script>