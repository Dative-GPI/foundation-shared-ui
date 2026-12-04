<template>
  <FSForm
    variant="submit"
    v-model="valid"
  >
    <FSCol>
      <FSText>
        {{ $tr("ui.button-submit-form.validity", "Form validity: {0}", validity) }}
      </FSText>
      <FSTextField
        :hideHeader="false"
        :rules="[TextRules.required()]"
        v-model="text"
      />
      <FSCheckbox
        :label="$tr('ui.button-submit-form.check', 'Please check this checkbox')"
        :description="$tr('ui.button-submit-form.check-description', 'This checkbox is mandatory')"
        :rules="[ToggleRules.required()]"
        v-model="checked"
      />
      <FSTagField
        :label="$tr('ui.common.tags', 'Tags')"
        v-model="tags"
      />
      <FSRow>
        <FSButton
          type="submit"
          :label="$tr('ui.button-submit-form.submit', 'Submit form')"
        />
        <FSButton
          :label="$tr('ui.button-submit-form.clear', 'Clear form')"
          @click="onClear"
        />
      </FSRow>
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import { TextRules, ToggleRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonSubmitForm",
  setup() {
    const valid = ref(false);
    const text = ref("");
    const checked = ref(false);
    const tags = ref<string[]>([]);

    const validity = computed((): string => valid.value.toString());

    const onClear = (): void => {
      text.value = "";
      checked.value = false;
      tags.value = [];
    };

    return {
      ToggleRules,
      TextRules,
      checked,
      validity,
      valid,
      text,
      tags,
      onClear
    };
  }
});
</script>
