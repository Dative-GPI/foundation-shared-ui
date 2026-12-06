<template>
  <FSForm
    @submit="valid = $event"
  >
    <FSCol>
      <FSDateTimeRangeField
        :label="$tr('ui.examples.rules-between-2024-01-02-and-2024-01-31', 'Rules: after 2024-01-02 & before 2024-01-31')"
        :rules="[DateRules.min(new Date(2024, 0, 2).getTime()), DateRules.max(new Date(2024, 0, 31).getTime())]"
        v-model="value"
      />
      <FSButton
        type="submit"
        :label="$tr('ui.common.submit', 'Submit')"
      />
      <FSText>
        {{ $tr("ui.examples.form-validity", "Form validity: {0}", valid == null ? "not submitted" : valid.toString()) }}
      </FSText>
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

// Les règles d'une période s'appliquent à chacune de ses dates, dans le formulaire comme sous le champ.
export default defineComponent({
  name: "DateTimeRangeFieldRulesEachDate",
  setup() {
    const value = ref<number[] | null>([new Date(2024, 0, 15, 9, 30).getTime(), new Date(2024, 0, 20, 18, 0).getTime()]);
    const valid = ref<boolean | null>(null);

    return {
      DateRules,
      value,
      valid
    };
  }
});
</script>
