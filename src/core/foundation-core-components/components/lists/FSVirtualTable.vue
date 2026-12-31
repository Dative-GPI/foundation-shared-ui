<template>
  <FSLoadDataTable
    v-if="isConfiguring"
  />
  <FSVirtualTableUI
    v-else
    ref="tableUI"
    :headers="headers"
    :items="props.items"
    :mode="actualMode"
    :showFilters="actualShowFilters"
    v-bind="virtualTableUIProps"
    v-on="virtualTableUIListeners"
    @update:headers="onUpdateHeaders"
    @update:mode="onUpdateMode"
    @update:showFilters="onUpdateShowFilters"
  >
    <template
      v-for="(_, name) in $slots"
      #[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData"
      />
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import _ from "lodash";
import { computed, defineComponent, onBeforeUnmount, ref, watch, type PropType } from "vue";

import { useUpdateUserOrganisationTable, useUserOrganisationTable } from "@dative-gpi/foundation-core-services/composables";
import { useDataTables } from "@dative-gpi/foundation-core-components/composables";
import { useDebounce, useTables, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import type { FSDataTableColumn, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { omitEmits, omitProps, pickProps, relayEmits } from "@dative-gpi/foundation-shared-components/utils";
import { virtualTableUIEmitsDefinition, virtualTableUIPropsDefinition, type VirtualTableMode } from "@dative-gpi/foundation-shared-components/components/lists/virtualTableUIDefinition";

import FSLoadDataTable from "@dative-gpi/foundation-shared-components/components/lists/FSLoadDataTable.vue";
import FSVirtualTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSVirtualTableUI.vue";

// Les colonnes, l'affichage des filtres et le mode viennent de la configuration de l'utilisateur : la table les tient.
const virtualTableUIForwardedProps = omitProps(virtualTableUIPropsDefinition, ["headers", "mode", "showFilters"]);
const virtualTableUIForwardedEmits = omitEmits(virtualTableUIEmitsDefinition, ["update:headers", "update:mode", "update:showFilters"]);

// Un tri sans colonne n'en est pas un : la configuration enregistrée l'écrit `{ key: null, order: null }`.
const savedOrder = (order: FSDataTableOrder | null): FSDataTableOrder | null => order?.key != null && order.order != null ? order : null;

// La table d'une liste (D21) : `FSVirtualTableUI`, avec la configuration de l'utilisateur (`tableCode`), qu'elle charge
// et enregistre comme `FSDataTable` : colonnes masquées et déplacées, tri, tableau ou tuiles. La liste charge les lignes,
// les cherche, les filtre, les trie et les groupe ; la table lui donne ses colonnes et son tri enregistré.
export default defineComponent({
  name: "FSVirtualTable",
  components: {
    FSLoadDataTable,
    FSVirtualTableUI
  },
  props: {
    ...virtualTableUIForwardedProps,
    tableCode: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    defaultMode: {
      type: String as PropType<VirtualTableMode>,
      required: false,
      default: "table"
    },
    debounceTime: {
      // Pause, en ms, avant d'enregistrer un changement de la configuration.
      type: Number,
      required: false,
      default: 1000
    },
    extraHeaders: {
      // Des colonnes que la configuration n'a pas.
      type: Array as PropType<FSDataTableColumn[]>,
      required: false,
      default: () => []
    },
    headersOptions: {
      // Pour une colonne, ce que la liste ajoute à sa configuration : options d'un filtre, fonction de tri…
      type: Object as PropType<{ [key: string]: Partial<FSDataTableColumn> }>,
      required: false,
      default: () => ({})
    }
  },
  // En plus des événements de `FSVirtualTableUI` :
  // - `update:headers` : les colonnes de la table, celles de la configuration avec les options de la liste, à chaque
  //   fois qu'elles changent, dès qu'elles sont chargées. La liste les donne à son composable (`useClientTable`…) ;
  // - `load:configuration` : la configuration est chargée, et son tri levé (`update:sortBy`). La liste peut charger ses
  //   lignes (D37).
  emits: {
    ...virtualTableUIForwardedEmits,
    "update:headers": (headers: FSDataTableColumn[]) => Array.isArray(headers),
    "load:configuration": () => true
  },
  setup(props, { emit }) {
    const { get: getUserOrganisationTable } = useUserOrganisationTable();
    const { update: updateUserOrganisationTable } = useUpdateUserOrganisationTable();
    const { initialized, table, updateTable, onTableCodeChange } = useDataTables();
    const { getTable, setTable } = useTables();
    const { debounce, cancel } = useDebounce();

    const virtualTableUIListeners = relayEmits(emit, virtualTableUIForwardedEmits);

    const tableUI = ref<InstanceType<typeof FSVirtualTableUI> | null>(null);

    const virtualTableUIProps = computed(() => pickProps(props, virtualTableUIForwardedProps));

    const isConfiguring = computed((): boolean => !initialized.value || table.value == null);

    // Les colonnes de la configuration, puis celles que la liste ajoute, avec les options de la liste.
    const headers = computed((): FSDataTableColumn[] => {
      const configured = table.value?.headers ?? [];
      const extra = props.extraHeaders.filter(extraHeader => !configured.some(header => header.value === extraHeader.value));
      return _.sortBy([...configured, ...extra], "index").map(header => ({
        ...header,
        ...(header.value != null ? props.headersOptions[header.value] : null)
      }));
    });

    const actualMode = computed((): VirtualTableMode => table.value?.mode ?? props.defaultMode);

    const actualShowFilters = computed((): boolean => table.value?.showFilters ?? false);

    const save = (): void => {
      if (props.tableCode) {
        updateTable(updateUserOrganisationTable, setTable, props.tableCode, props.defaultMode);
      }
    };

    const onUpdateHeaders = (value: FSDataTableColumn[]): void => {
      if (table.value) {
        table.value.headers = value;
      }
    };

    const onUpdateMode = (value: VirtualTableMode): void => {
      if (table.value) {
        table.value.mode = value;
      }
    };

    const onUpdateShowFilters = (value: boolean): void => {
      if (table.value) {
        table.value.showFilters = value;
      }
    };

    // Amène la ligne `index` de la liste dans la zone visible.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      await tableUI.value?.scrollToIndex(index, options);
    };

    // Avant le démontage : une table qui la remplace aussitôt (retour sur la liste) relit déjà la configuration.
    onBeforeUnmount(() => {
      cancel();
      save();
    });

    // La configuration chargée, la liste reçoit ses colonnes et son tri, puis sait qu'elle peut charger : dans cet ordre,
    // pour que sa première requête parte avec eux.
    watch(() => props.tableCode, async (): Promise<void> => {
      await onTableCodeChange(getUserOrganisationTable, getTable, props.tableCode, props.defaultMode);
      emit("update:headers", headers.value);
      const order = savedOrder(table.value?.sortBy ?? null);
      if (!_.isEqual(order, props.sortBy)) {
        emit("update:sortBy", order);
      }
      emit("load:configuration");
    }, { immediate: true });

    watch(headers, (value, former) => {
      if (initialized.value && !_.isEqual(value, former)) {
        emit("update:headers", value);
      }
    });

    // Le tri appartient à la liste : la table l'enregistre quand il change.
    watch(() => props.sortBy, (order) => {
      if (table.value && initialized.value && !_.isEqual(savedOrder(table.value.sortBy), order)) {
        table.value.sortBy = order;
      }
    });

    watch(() => (table.value ? { ...table.value } : null), (_value, former) => {
      if (table.value && former && initialized.value) {
        debounce(save, props.debounceTime);
      }
    }, { deep: true });

    return {
      props,
      tableUI,
      headers,
      actualMode,
      actualShowFilters,
      isConfiguring,
      virtualTableUIProps,
      virtualTableUIListeners,
      scrollToIndex,
      onUpdateHeaders,
      onUpdateMode,
      onUpdateShowFilters
    };
  }
});
</script>
