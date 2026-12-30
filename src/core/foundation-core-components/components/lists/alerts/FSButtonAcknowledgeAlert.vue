<template>
  <FSButton
    prependIcon="mdi-checkbox-blank-outline"
    :label="$tr('ui.alert.acknowledge', 'Acknowledge')"
    @click="dialog = true"
  />
  <FSDialogAcknowledgeAlert
    :alertId="props.alertId"
    v-model="dialog"
  />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSDialogAcknowledgeAlert from "@dative-gpi/foundation-core-components/components/lists/alerts/FSDialogAcknowledgeAlert.vue";

export default defineComponent({
  name: "FSButtonAcknowledgeAlert",
  components: {
    FSButton,
    FSDialogAcknowledgeAlert
  },
  props: {
    alertId: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const dialog = ref(false);

    return {
      props,
      dialog
    };
  }
});
</script>
