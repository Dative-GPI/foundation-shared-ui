<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-fullscreen', 'Dialog fullscreen')"
      @click="dialogOpen = true"
    />
    <FSDialog
      v-model="dialogOpen"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :fullscreen="true"
      width="100%"
    >
      <FSCard
        width="100%"
        height="100%"
        padding="20px"
        :border="false"
      >
        <FSFadeOut
          maxHeight="100%"
          :scrollOutside="false"
        >
          <FSCol>
            <FSSpan
              v-for="i in 100"
              :key="i"
            >
              {{ $tr("ui.examples.this-is-a-fullscreen-dialog", "This is a fullscreen dialog") }}
            </FSSpan>
            <FSButton
              :label="$tr('ui.examples.close', 'Close')"
              @click="dialogOpen = false"
            />
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSDialog>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogFullScreen",
  setup() {
    const dialogOpen = ref(false);

    return {
      ColorEnum,
      dialogOpen
    };
  }
});
</script>
