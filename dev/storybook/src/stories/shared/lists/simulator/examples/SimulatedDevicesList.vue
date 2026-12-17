<template>
  <FSVirtualTableUI
    ref="table"
    :headers="headers"
    :items="items"
    :loading="loading"
    :search="search"
    :filters="filters"
    :sortBy="sortBy"
    :modelValue="props.modelValue"
    :height="600"
    @update:search="onSearch"
    @update:filters="onFilters"
    @update:sortBy="onSortBy"
    @update:range="onRange"
    @update:modelValue="$emit('update:modelValue', $event)"
    @select:all="onSelectAll"
    @click:row="$emit('click:row', $event)"
  />
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from "vue";

import type { DeviceOrganisationInfos } from "@dative-gpi/foundation-core-domain/models";
import { useClientTable, useServerTable } from "@dative-gpi/foundation-shared-components/composables";
import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { useSimulatedDevices, useSimulatedDevicesCount, useSimulatedModels } from "../simulatedDevices";
import { isSimulatedFailure } from "../simulatedServer";

// Une liste d'équipements dans les deux modes : elle charge, cherche, filtre et trie les lignes, la table les affiche. Le
// template est le même.
export default defineComponent({
  name: "SimulatedDevicesList",
  props: {
    loadMode: {
      type: String as PropType<"client" | "server">,
      required: false,
      default: "client"
    },
    modelValue: {
      // Les ids des équipements sélectionnés.
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    }
  },
  // `update:rowsCount` : le nombre de lignes de la liste, après recherche et filtres.
  // `update:loading` : la liste attend les premières lignes d'un chargement.
  // `update:modelValue` : la sélection a changé. `click:row` : un clic sur un équipement.
  emits: ["update:range", "update:rowsCount", "update:loading", "update:modelValue", "click:row"],
  setup(props, { emit }) {
    // Le mode d'une liste ne change pas pendant qu'elle est affichée.
    const isServerMode = props.loadMode === "server";

    const { fetch: countMany } = useSimulatedDevicesCount();
    const { entities: models, getMany: getModels } = useSimulatedModels();

    // En mode front, la table lit les valeurs des filtres dans les équipements reçus. En mode serveur, elle n'a pas tous
    // les équipements : la liste charge les modèles, et le filtre des fabricants n'existe pas, l'API ne sachant pas
    // filtrer par fabricant.
    const headers = computed((): FSDataTableColumn[] => [
      { text: "Label", value: "label", index: 0, hidden: false, sortable: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 160, sortable: true },
      isServerMode
        ? {
          text: "Model", value: "modelLabel", index: 2, hidden: false, sortable: true, filterable: true,
          fixedFilters: models.value.map(model => ({ value: model.id, text: model.label }))
        }
        : { text: "Model", value: "modelLabel", index: 2, hidden: false, sortable: true, filterable: true },
      { text: "Manufacturer", value: "manufacturerLabel", index: 3, hidden: false, sortable: true, filterable: !isServerMode }
    ]);

    // En mode front, une instance charge toute la liste. En mode serveur, la table en crée une par bloc.
    const useFrontTable = () => {
      const { entities, fetching, getMany } = useSimulatedDevices();
      return { ...useClientTable(entities, fetching, () => headers.value), load: async () => { await getMany(); } };
    };

    const useBlocksTable = () => useServerTable(useSimulatedDevices, countMany, () => headers.value, {
      toFilters: ({ modelLabel }) => ({ modelsIds: modelLabel ?? null })
    });

    const table = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const { items, loading, search, filters, sortBy, load, onUpdateSearch, onUpdateFilters, onUpdateSortBy, onUpdateRange, selectAll } = isServerMode ? useBlocksTable() : useFrontTable();

    // Une panne voulue se lit dans le journal du simulateur. Toute autre erreur reste une erreur.
    const ignoreSimulatedFailure = (error: unknown) => {
      if (!isSimulatedFailure(error)) {
        throw error;
      }
    };

    const safely = <T>(handler: (value: T) => Promise<void>) => async (value: T): Promise<void> => {
      await handler(value).catch(ignoreSimulatedFailure);
    };

    const onSearch = safely(onUpdateSearch);

    const onFilters = safely(onUpdateFilters);

    const onSortBy = safely(onUpdateSortBy);

    const onRange = async (range: VirtualRange): Promise<void> => {
      emit("update:range", range);
      await onUpdateRange(range).catch(ignoreSimulatedFailure);
    };

    // « Tout sélectionner » : la liste sélectionne toutes ses lignes, après avoir demandé en mode serveur celles qui
    // manquent.
    const onSelectAll = safely(async (): Promise<void> => {
      emit("update:modelValue", await selectAll());
    });

    // L'équipement de la ligne `index`, `null` s'il n'est pas encore reçu : le simulateur le renomme ou le retire.
    const deviceAt = (index: number): DeviceOrganisationInfos | null => items.value[index] ?? null;

    const scrollToIndex = async (index: number): Promise<void> => {
      await table.value?.scrollToIndex(index);
    };

    load().catch(ignoreSimulatedFailure);
    if (isServerMode) {
      getModels().catch(ignoreSimulatedFailure);
    }

    watch(() => items.value.length, (count) => {
      emit("update:rowsCount", count);
    }, { immediate: true });

    watch(loading, (isLoading) => {
      emit("update:loading", isLoading);
    }, { immediate: true });

    return {
      props,
      table,
      headers,
      items,
      loading,
      search,
      filters,
      sortBy,
      onSearch,
      onFilters,
      onSortBy,
      onRange,
      onSelectAll,
      deviceAt,
      scrollToIndex
    };
  }
});
</script>
