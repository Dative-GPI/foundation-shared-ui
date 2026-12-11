<template>
  <FSCol>
    <FSPeriodicField
      v-model="cron"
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


// Champ composé : vider une partie émet `null` et garde les autres affichées ; « Reset » (`null` venu du parent) vide
// tout le champ.
export default defineComponent({
  name: "PeriodicFieldEmptiedPart",
  setup() {
    const cron = ref<string | null>("30 8 */3 * *");

    const valueLabel = computed((): string => JSON.stringify(cron.value));

    const onReset = (): void => {
      cron.value = null;
    };

    return {
      cron,
      valueLabel,
      onReset
    };
  }
});
</script>
