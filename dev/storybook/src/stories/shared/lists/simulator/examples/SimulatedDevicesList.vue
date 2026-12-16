<template>
  <FSVirtualTableUI
    ref="table"
    :headers="headers"
    :items="items"
    :loading="loading"
    :height="600"
    @update:range="onRange"
  />
</template>

<script lang="ts">
import { defineComponent, ref, type PropType } from "vue";

import { useClientTable, useServerTable } from "@dative-gpi/foundation-shared-components/composables";
import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { getSimulatedDevicesBlock, useSimulatedDevices } from "../simulatedDevices";

// Une liste d'équipements dans les deux modes : elle charge les lignes, la table les affiche. Le template est le même.
export default defineComponent({
  name: "SimulatedDevicesList",
  props: {
    loadMode: {
      type: String as PropType<"client" | "server">,
      required: false,
      default: "client"
    }
  },
  emits: ["update:range"],
  setup(props, { emit }) {
    const { entities, fetching, getMany } = useSimulatedDevices();
    const clientTable = useClientTable(entities, fetching);
    const serverTable = useServerTable(getSimulatedDevicesBlock);

    const table = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    // Le mode d'une liste ne change pas pendant qu'elle est affichée.
    const isServerMode = props.loadMode === "server";
    const { items, loading, onUpdateRange } = isServerMode ? serverTable : clientTable;

    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Code", value: "code", index: 1, hidden: false, width: 160 },
      { text: "Model", value: "modelLabel", index: 2, hidden: false },
      { text: "Manufacturer", value: "manufacturerLabel", index: 3, hidden: false }
    ];

    const onRange = async (range: VirtualRange): Promise<void> => {
      emit("update:range", range);
      await onUpdateRange(range);
    };

    const scrollToIndex = async (index: number): Promise<void> => {
      await table.value?.scrollToIndex(index);
    };

    if (isServerMode) {
      serverTable.load();
    }
    else {
      getMany();
    }

    return {
      table,
      headers,
      items,
      loading,
      onRange,
      scrollToIndex
    };
  }
});
</script>
