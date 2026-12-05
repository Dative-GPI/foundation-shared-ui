<template>
  <FSCol>
    <FSDurationField
      :label="$tr('ui.examples.duration', 'Duration')"
      v-model="duration"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", valueLabel) }}
    </FSText>
    <FSButton
      :label="$tr('ui.examples.reset', 'Reset')"
      @click="onReset"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

// Champ composé dont les parties s'additionnent : des heures vidées comptent pour 0, les deux parties vidées donnent
// `null` ; « Reset » (`null` venu du parent) vide tout le champ.
export default defineComponent({
  name: "DurationFieldEmptiedPart",
  setup() {
    const duration = ref<number | null>((2 * 60 + 30) * 60 * 1000);

    const valueLabel = computed((): string => JSON.stringify(duration.value));

    const onReset = (): void => {
      duration.value = null;
    };

    return {
      duration,
      valueLabel,
      onReset
    };
  }
});
</script>
