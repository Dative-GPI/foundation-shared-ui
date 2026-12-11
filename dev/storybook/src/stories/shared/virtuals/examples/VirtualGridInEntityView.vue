<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
  >
    <template
      #toolbar
    >
      <FSButtonEdit
        @click="showFirstBlock = !showFirstBlock"
      />
      <FSButtonRemove
        @click="showSecondBlock = !showSecondBlock"
      />
    </template>
    <FSCol
      gap="32px"
    >
      <FSCard
        v-if="showFirstBlock"
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.first-block", "First block (Edit hides it)") }}
        </FSText>
      </FSCard>
      <FSCard
        v-if="showSecondBlock"
        height="200"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.second-block", "Second block (Remove hides it)") }}
        </FSText>
      </FSCard>
      <FSVirtualGrid
        :items="items"
        :columns="columns"
        :rowHeight="40"
        :gap="10"
      >
        <template
          #cell.label="{ item }"
        >
          <FSText>
            {{ item.label }}
          </FSText>
        </template>
      </FSVirtualGrid>
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-list", "Below the list") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridInEntityView",
  setup() {
    const showFirstBlock = ref(true);
    const showSecondBlock = ref(true);

    const columns = [
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
      { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
      { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
      { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
    ];
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index + 1}`,
      code: `item-${index + 1}`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns,
      showFirstBlock,
      showSecondBlock
    };
  }
});
</script>
