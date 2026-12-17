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

import { useSimulatedDevices, useSimulatedDevicesCount } from "../simulatedDevices";
import { isSimulatedFailure } from "../simulatedServer";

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
    const { fetch: countMany } = useSimulatedDevicesCount();
    const clientTable = useClientTable(entities, fetching);
    const serverTable = useServerTable(getMany, fetching, countMany);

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

    // Une panne voulue se lit dans le journal du simulateur. Toute autre erreur reste une erreur.
    const ignoreSimulatedFailure = (error: unknown) => {
      if (!isSimulatedFailure(error)) {
        throw error;
      }
    };

    const onRange = async (range: VirtualRange): Promise<void> => {
      emit("update:range", range);
      await onUpdateRange(range).catch(ignoreSimulatedFailure);
    };

    const scrollToIndex = async (index: number): Promise<void> => {
      await table.value?.scrollToIndex(index);
    };

    const load = async (): Promise<void> => {
      await (isServerMode ? serverTable.load() : getMany());
    };

    load().catch(ignoreSimulatedFailure);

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
