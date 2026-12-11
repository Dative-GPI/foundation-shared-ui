<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-multiform', 'Dialog multiform')"
      @click="dialogOpen = true"
    />
    <FSDialogMultiForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :subtitle="$tr('ui.examples.3-pages-form', '3 pages form')"
      :showCancelButton="true"
      :showSubmitButton="true"
      :steps="3"
      mode="tabs"
      @click:submitButton="dialogOpen = false"
    >
      <template
        #tab-1
      >
        <FSRow
          gap="8px"
        >
          <FSIcon>
            mdi-cog
          </FSIcon>
          <FSSpan>
            {{ $tr("ui.examples.configuration", "Configuration") }}
          </FSSpan>
          <FSChip
            label="2"
          />
        </FSRow>
      </template>
      <template
        #tab-2-icon
      >
        mdi-home
      </template>
      <template
        #tab-2-label
      >
        {{ $tr("ui.examples.home", "Home") }}
      </template>
      <template
        #step-1
      >
        <FSTextField
          :label="$tr('ui.examples.label-1', 'Label 1')"
          v-model="label1"
        />
      </template>
      <template
        #step-2
      >
        <FSTextField
          :label="$tr('ui.examples.label-2', 'Label 2')"
          v-model="label2"
        />
      </template>
      <template
        #step-3
      >
        <FSTextField
          :label="$tr('ui.examples.label-3', 'Label 3')"
          v-model="label3"
        />
      </template>
    </FSDialogMultiForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogTabsForm",
  setup() {
    const dialogOpen = ref(false);
    const label1 = ref("");
    const label2 = ref("");
    const label3 = ref("");

    return {
      ColorEnum,
      dialogOpen,
      label1,
      label2,
      label3
    };
  }
});
</script>
