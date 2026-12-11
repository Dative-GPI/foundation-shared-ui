<template>
  <FSRow
    gap="10px"
  >
    <FSButton
      :label="$tr('ui.examples.dialog-singular', 'Dialog - singular')"
      @click="dialog1 = true"
    />
    <FSButton
      :label="$tr('ui.examples.dialog-plural', 'Dialog - plural')"
      @click="dialog2 = true"
    />
    <FSButton
      :label="$tr('ui.examples.dialog-large-number', 'Dialog - large number')"
      @click="dialog3 = true"
    />
    <FSDialogRemove
      v-model="dialog1"
      :removeTotal="1"
      :removing="removing1"
      @click:submitButton="removing1 = true"
    />
    <FSDialogRemove
      v-model="dialog2"
      :removeTotal="12"
      :removing="removing2"
      @click:submitButton="removing2 = true"
    />
    <FSDialogRemove
      v-model="dialog3"
      :removeTotal="9999999"
      :removing="removing3"
      @click:submitButton="removing3 = true"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DialogRemove",
  setup() {
    const dialog1 = ref(false);
    const removing1 = ref(false);
    const dialog2 = ref(false);
    const removing2 = ref(false);
    const dialog3 = ref(false);
    const removing3 = ref(false);

    return {
      dialog1,
      dialog2,
      dialog3,
      removing1,
      removing2,
      removing3
    };
  }
});
</script>
