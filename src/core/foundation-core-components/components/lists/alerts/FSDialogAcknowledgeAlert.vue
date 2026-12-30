<template>
  <FSDialogSubmit
    :title="$tr('ui.alert.acknowledge', 'Acknowledge')"
    :load="acknowledgingAlert"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    @click:submitButton="onAcknowledge"
  >
    <template
      #body
    >
      <FSCol
        gap="16px"
      >
        <FSRow>
          <FSIcon
            :color="ColorEnum.Warning"
          >
            mdi-alert-outline
          </FSIcon>
          <FSRow
            gap="2px"
          >
            <FSSpan>
              {{ $tr("ui.alert.acknowledge-warning", "Do you want to acknowledge this alert?") }}
            </FSSpan>
          </FSRow>
        </FSRow>
        <FSSpan>
          {{ $tr("ui.alert.acknowledge-final-warning", "This action is definitive") }}
        </FSSpan>
        <FSErrorToast
          v-if="error"
          :errorCode="error"
        />
      </FSCol>
    </template>
  </FSDialogSubmit>
</template>

<script lang="ts">
import { defineComponent, ref, watch, type PropType } from "vue";

import { useAcknowledgeAlert } from "@dative-gpi/foundation-core-services/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSDialogSubmit from "@dative-gpi/foundation-shared-components/components/FSDialogSubmit.vue";
import FSErrorToast from "@dative-gpi/foundation-shared-components/components/FSErrorToast.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";

// La confirmation avant d'acquitter une alerte. Une liste n'en a qu'une, pour l'alerte dont on a choisi le bouton.
export default defineComponent({
  name: "FSDialogAcknowledgeAlert",
  components: {
    FSCol,
    FSDialogSubmit,
    FSErrorToast,
    FSIcon,
    FSRow,
    FSSpan
  },
  props: {
    alertId: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    modelValue: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { fetch: acknowledgeAlert, fetching: acknowledgingAlert } = useAcknowledgeAlert();

    const error = ref<string | null>(null);

    const onAcknowledge = async (): Promise<void> => {
      if (props.alertId == null) {
        return;
      }
      try {
        error.value = null;
        await acknowledgeAlert(props.alertId);
        emit("update:modelValue", false);
      }
      catch (exception: any) {
        error.value = exception.response.data;
      }
    };

    // L'erreur d'une alerte ne s'affiche pas pour la suivante.
    watch(() => props.modelValue, (isOpen) => {
      if (isOpen) {
        error.value = null;
      }
    });

    return {
      props,
      acknowledgingAlert,
      ColorEnum,
      error,
      onAcknowledge
    };
  }
});
</script>
