<template>
  <FSCol>
    <FSTranslateField
      :label="$tr('ui.examples.label', 'Label')"
      v-model="label"
      v-model:translations="translations"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", translationsLabel) }}
    </FSText>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

// Les traductions se modifient dans un dialog : rien ne change chez le parent avant « Validate ».
export default defineComponent({
  name: "TranslateFieldCancel",
  setup() {
    const label = ref<string | null>("Hello");
    const translations = ref([{ languageCode: "fr-FR", label: "Bonjour" }]);

    const translationsLabel = computed((): string => JSON.stringify(translations.value));

    return {
      label,
      translations,
      translationsLabel
    };
  }
});
</script>
