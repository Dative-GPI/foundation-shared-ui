<template>
  <FSCol>
    <FSText>
      {{ $tr("ui.examples.card", "Card :") }}
    </FSText>
    <FSGroupTileUI
      v-model="modelValue"
      :label="$tr('ui.examples.dynasties-dystopia', 'Dynasties & Dystopia')"
      code="Denzel Curry featuring Gizzle and Bren Joy"
      icon="mdi-group"
      :recursiveGroupsIds="Array.from(Array(50).keys()).map((i) => i.toString())"
      :recursiveDeviceOrganisationsIds="Array.from(Array(100).keys()).map((i) => i.toString())"
    />
    <FSText>
      {{ $tr("ui.examples.loading", "Loading :") }}
    </FSText>
    <FSLoadTile
      :label="$tr('ui.examples.dynasties-dystopia', 'Dynasties & Dystopia')"
      code="Denzel Curry featuring Gizzle and Bren Joy"
      icon="mdi-group"
      :recursiveGroupsIds="Array.from(Array(50).keys()).map((i) => i.toString())"
      :recursiveDeviceOrganisationsIds="Array.from(Array(100).keys()).map((i) => i.toString())"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "GroupDefault",
  setup() {
    const modelValue = ref(false);

    return {
      modelValue
    };
  }
});
</script>
