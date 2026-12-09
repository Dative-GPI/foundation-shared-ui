<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-submit', 'Dialog submit')"
      @click="dialogOpen = true"
    />
    <FSDialogSubmit
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :showCancelButton="true"
      :showSubmitButton="true"
    >
      <template
        #body
      >
        <FSSpan
          v-for="i in 100"
          :key="i"
        >
          {{ $tr("ui.examples.this-is-a-submit-dialog", "This is a submit dialog") }}
        </FSSpan>
      </template>
    </FSDialogSubmit>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogSubmit",
  setup() {
    const dialogOpen = ref(false);

    return {
      ColorEnum,
      dialogOpen
    };
  }
});
</script>
