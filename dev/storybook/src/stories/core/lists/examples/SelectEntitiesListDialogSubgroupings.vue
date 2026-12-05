<template>
  <FSCol>
    <FSRow
      align="center-left"
    >
      <FSButton
        :label="$tr('ui.examples.open-dialog', 'Open dialog')"
        @click="dialog = true"
      />
      <FSText>
        {{ $tr("ui.examples.selected-count", "{0} selected", selecteds.length) }}
      </FSText>
    </FSRow>
    <FSDialogSelectEntities
      :entityType="EntityType.Subgrouping"
      v-model:selecteds="selecteds"
      v-model="dialog"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { EntityType } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "SelectEntitiesListDialogSubgroupings",
  setup() {
    const dialog = ref(false);
    const selecteds = ref<string[]>([]);

    return {
      dialog,
      EntityType,
      selecteds
    };
  }
});
</script>
