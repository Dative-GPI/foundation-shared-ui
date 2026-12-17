<template>
  <FSVirtualTable
    ref="table"
    :tableCode="props.tableCode"
    :headersOptions="headersOptions"
    :items="items"
    :loading="loading"
    :search="search"
    :filters="filters"
    :sortBy="sortBy"
    :groupBy="props.groupBy"
    :selectableGroups="selectableGroups"
    :modelValue="props.modelValue"
    :height="600"
    @update:headers="onHeaders"
    @update:search="onSearch"
    @update:filters="onFilters"
    @update:sortBy="onSortBy"
    @update:range="onRange"
    @update:modelValue="$emit('update:modelValue', $event)"
    @select:all="onSelectAll"
    @click:row="$emit('click:row', $event)"
    @load:configuration="onConfigured"
  />
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from "vue";

import type { DeviceOrganisationInfos } from "@dative-gpi/foundation-core-domain/models";
import { useClientTable, useServerTable } from "@dative-gpi/foundation-shared-components/composables";
import type { FSDataTableColumn, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { useSimulatedDevices, useSimulatedDevicesCount, useSimulatedModels } from "../simulatedDevices";
import { isSimulatedFailure } from "../simulatedServer";

// Une liste d'équipements dans les deux modes : elle charge, cherche, filtre, trie et groupe les lignes, la table les
// affiche avec les réglages de l'utilisateur. Le template est le même.
export default defineComponent({
  name: "SimulatedDevicesList",
  props: {
    tableCode: {
      // Les réglages de la table, enregistrés pour l'utilisateur.
      type: String,
      required: true
    },
    loadMode: {
      type: String as PropType<"client" | "server">,
      required: false,
      default: "client"
    },
    groupBy: {
      // La colonne qui groupe les équipements.
      type: Object as PropType<FSDataTableOrder | null>,
      required: false,
      default: null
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

    // Les colonnes viennent des réglages de la table ; la liste y ajoute ce qu'elle sait. En mode front, la table lit
    // les valeurs des filtres dans les équipements reçus. En mode serveur, elle n'a pas tous les équipements : la liste
    // charge les modèles, et le filtre des fabricants n'existe pas, l'API ne sachant pas filtrer par fabricant.
    const headersOptions = computed((): Record<string, Partial<FSDataTableColumn>> => ({
      code: { width: 160 },
      ...(isServerMode
        ? {
          modelLabel: { fixedFilters: models.value.map(model => ({ value: model.id, text: model.label })) },
          manufacturerLabel: { filterable: false }
        }
        : {})
    }));

    const headers = ref<FSDataTableColumn[]>([]);

    // En mode front, une instance charge toute la liste. En mode serveur, la table en crée une par bloc.
    const useFrontTable = () => {
      const { entities, fetching, getMany } = useSimulatedDevices();
      return { ...useClientTable(entities, fetching, () => headers.value), load: async () => { await getMany(); } };
    };

    const useBlocksTable = () => useServerTable(useSimulatedDevices, countMany, () => headers.value, {
      toFilters: ({ modelLabel }) => ({ modelsIds: modelLabel ?? null })
    });

    const table = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const {
      items, loading, search, filters, sortBy, load, onUpdateSearch, onUpdateFilters, onUpdateSortBy, onUpdateGroupBy, onUpdateRange, selectAll
    } = isServerMode ? useBlocksTable() : useFrontTable();

    // Une panne voulue se lit dans le journal du simulateur. Toute autre erreur reste une erreur.
    const ignoreSimulatedFailure = (error: unknown) => {
      if (!isSimulatedFailure(error)) {
        throw error;
      }
    };

    const safely = <T>(handler: (value: T) => Promise<void>) => async (value: T): Promise<void> => {
      await handler(value).catch(ignoreSimulatedFailure);
    };

    const onHeaders = (value: FSDataTableColumn[]): void => {
      headers.value = value;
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
    const onSelectAll = async (): Promise<void> => {
      await selectAll().then(ids => emit("update:modelValue", ids), ignoreSimulatedFailure);
    };

    // En mode serveur, la première requête attend les réglages de la table, qui donnent son tri (D37). En mode front, la
    // liste est déjà en route : elle trie en mémoire.
    const onConfigured = async (): Promise<void> => {
      if (isServerMode) {
        await load().catch(ignoreSimulatedFailure);
      }
    };

    // L'équipement de la ligne `index`, `null` s'il n'est pas encore reçu : le simulateur le renomme ou le retire.
    const deviceAt = (index: number): DeviceOrganisationInfos | null => items.value[index] ?? null;

    const scrollToIndex = async (index: number): Promise<void> => {
      await table.value?.scrollToIndex(index);
    };

    if (isServerMode) {
      getModels().catch(ignoreSimulatedFailure);
    }
    else {
      load().catch(ignoreSimulatedFailure);
    }

    watch(() => props.groupBy, (value) => {
      onUpdateGroupBy(value).catch(ignoreSimulatedFailure);
    }, { immediate: true });

    watch(() => items.value.length, (count) => {
      emit("update:rowsCount", count);
    }, { immediate: true });

    watch(loading, (isLoading) => {
      emit("update:loading", isLoading);
    }, { immediate: true });

    return {
      props,
      table,
      selectableGroups: !isServerMode,
      headersOptions,
      items,
      loading,
      search,
      filters,
      sortBy,
      onHeaders,
      onSearch,
      onFilters,
      onSortBy,
      onRange,
      onSelectAll,
      onConfigured,
      deviceAt,
      scrollToIndex
    };
  }
});
</script>
