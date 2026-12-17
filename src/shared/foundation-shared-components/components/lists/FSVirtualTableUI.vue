<template>
  <FSCol>
    <FSRow
      v-if="showToolbar"
    >
      <FSSearchField
        v-if="props.showSearch"
        :hideHeader="true"
        :modelValue="props.search"
        @update:modelValue="onUpdateSearch"
      />
      <FSFilterButton
        v-for="columnFilter in columnFilters"
        :key="columnFilter.header.value"
        :header="columnFilter.header"
        :filters="columnFilter.values"
        @update:filter="onUpdateFilter(columnFilter.header.value, $event)"
      >
        <template
          #custom="customSlotProps"
        >
          <slot
            :name="columnFilter.customSlot"
            v-bind="customSlotProps"
          />
        </template>
        <template
          #default="defaultSlotProps"
        >
          <slot
            :name="columnFilter.slot"
            v-bind="defaultSlotProps"
          />
        </template>
      </FSFilterButton>
      <FSChip
        v-if="isFiltered"
        variant="standard"
        :label="$tr('data-table.reset-filters', 'Reset')"
        :clickable="true"
        @click="onResetFilters"
      />
    </FSRow>
    <FSVirtualGrid
      ref="grid"
      :items="props.items"
      :columns="gridColumns"
      :rowHeight="props.rowHeight"
      :height="props.height"
      :aria-busy="props.loading"
      @update:range="$emit('update:range', $event)"
    >
      <template
        #header="{ header }"
      >
        <FSButton
          v-if="header.sortable"
          :label="header.text"
          :appendIcon="header.sortIcon"
          @click="onToggleSort(header.value)"
        />
        <FSText
          v-else
        >
          {{ header.text }}
        </FSText>
      </template>
      <!-- Du texte, sans composant : chaque nouvel écran de lignes (recherche, saut) en monte des centaines. -->
      <template
        v-for="column in columns"
        #[column.cellSlot]="{ item }"
      >
        <slot
          :name="column.itemSlot"
          v-bind="{ item }"
        >
          {{ item[column.value] }}
        </slot>
      </template>
      <!-- La ligne dit déjà qu'elle attend (`aria-busy`) : sans `aria-hidden`, chaque chargement serait une alerte. -->
      <template
        #placeholder
      >
        <FSLoader
          aria-hidden="true"
          width="100%"
          :height="props.rowHeight"
        />
      </template>
    </FSVirtualGrid>
    <FSLoader
      v-if="showLoader"
      width="100%"
      :height="props.rowHeight"
    />
    <FSText
      v-if="showNoData"
    >
      {{ $tr("ui.common.no-data", "No data") }}
    </FSText>
  </FSCol>
</template>

<script lang="ts">
import _ from "lodash";
import { computed, defineComponent, ref, type PropType } from "vue";

import type { FSDataTableColumn, FSDataTableFilter, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { useTableColumns, type TableFilters, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";

import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSFilterButton from "@dative-gpi/foundation-shared-components/components/lists/FSFilterButton.vue";
import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSLoader from "@dative-gpi/foundation-shared-components/components/FSLoader.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

type ShownColumn = FSDataTableColumn & { value: string };

// Le sens d'un tri, annoncé aux lecteurs d'écran (`aria-sort`), et l'icône de son bouton.
const SORTS = {
  asc: { sort: "ascending", sortIcon: "mdi-sort-reverse-variant" },
  desc: { sort: "descending", sortIcon: "mdi-sort-variant" },
  none: { sort: null, sortIcon: "mdi-sort-variant-off" }
} as const;

// La table affiche les lignes qu'elle reçoit et lève des événements. La liste qui l'utilise agit : elle charge les
// lignes, d'un coup (`useClientTable`) ou par blocs (`useServerTable`), et les cherche, les filtre et les trie. La table
// ne sait pas comment.
export default defineComponent({
  name: "FSVirtualTableUI",
  components: {
    FSVirtualGrid,
    FSFilterButton,
    FSSearchField,
    FSButton,
    FSLoader,
    FSChip,
    FSText,
    FSCol,
    FSRow
  },
  props: {
    headers: {
      type: Array as PropType<FSDataTableColumn[]>,
      required: true
    },
    items: {
      // Une entrée par ligne de la liste, `null` pour une ligne pas encore reçue.
      // `any` : sans générique (defineComponent), le type des lignes du consommateur ne peut pas être exprimé ;
      // avec `object`, leurs champs seraient inaccessibles dans les slots.
      type: Array as PropType<any[]>,
      required: true
    },
    search: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    filters: {
      // Pour chaque colonne filtrable, ses valeurs, et celles que l'utilisateur a masquées : la liste les fournit.
      type: Object as PropType<TableFilters>,
      required: false,
      default: () => ({})
    },
    sortBy: {
      type: Object as PropType<FSDataTableOrder | null>,
      required: false,
      default: null
    },
    showSearch: {
      type: Boolean,
      required: false,
      default: true
    },
    loading: {
      type: Boolean,
      required: false,
      default: false
    },
    rowHeight: {
      type: Number,
      required: false,
      default: 40
    },
    height: {
      // Sans hauteur, la table défile avec la page ou le FSFadeOut parent.
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    }
  },
  // `update:range` : les lignes affichées (`VirtualRange`), à chaque fois qu'elles changent.
  // `update:search`, `update:filters`, `update:sortBy` : l'utilisateur a changé la recherche, un filtre ou le tri.
  emits: ["update:range", "update:search", "update:filters", "update:sortBy"],
  setup(props, { emit }) {
    const { columns } = useTableColumns(() => props.headers);

    const grid = ref<InstanceType<typeof FSVirtualGrid> | null>(null);

    // Les colonnes de la grille, avec le sens de leur tri.
    const gridColumns = computed(() => columns.value.map(column => ({ ...column, ...SORTS[orderOf(column.value)] })));

    // Un bouton par colonne affichée qui a un filtre, dans l'ordre des colonnes. Ses valeurs viennent de la liste.
    const columnFilters = computed(() => props.headers
      .filter((header): header is ShownColumn => !header.hidden && header.value != null && header.value in props.filters)
      .sort((a, b) => a.index - b.index)
      .map(header => ({
        header,
        values: props.filters[header.value],
        slot: `filter.${header.value}`,
        customSlot: `filter.${header.value}-custom`
      })));

    const isFiltered = computed((): boolean => Object.values(props.filters).some(values => values.some(value => value.hidden)));

    const showToolbar = computed((): boolean => props.showSearch || columnFilters.value.length > 0);

    const showLoader = computed((): boolean => props.loading && props.items.length === 0);

    // Jamais avant la réponse : une liste qui se charge n'est pas encore une liste vide.
    const showNoData = computed((): boolean => !props.loading && props.items.length === 0);

    // Le sens du tri d'une colonne, `none` si la liste n'est pas triée par elle.
    const orderOf = (key: string): keyof typeof SORTS => props.sortBy?.key === key && props.sortBy.order ? props.sortBy.order : "none";

    // Amène la ligne `index` dans la zone visible, même si elle n'est pas rendue.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      await grid.value?.scrollToIndex(index, options);
    };

    // Une recherche, un filtre ou un tri changé par l'utilisateur ramène en haut de la liste.
    const onUpdateSearch = async (value: string | null): Promise<void> => {
      emit("update:search", value);
      await scrollToIndex(0);
    };

    const onUpdateFilter = async (key: string, values: FSDataTableFilter[]): Promise<void> => {
      emit("update:filters", { ...props.filters, [key]: values });
      await scrollToIndex(0);
    };

    const onResetFilters = async (): Promise<void> => {
      emit("update:filters", _.mapValues(props.filters, values => values.map(value => ({ ...value, hidden: false }))));
      await scrollToIndex(0);
    };

    // Un clic sur une colonne la trie dans l'ordre croissant, puis décroissant, puis retire le tri.
    const onToggleSort = async (key: string): Promise<void> => {
      if (props.sortBy?.key !== key) {
        emit("update:sortBy", { key, order: "asc" });
      }
      else if (props.sortBy.order === "asc") {
        emit("update:sortBy", { key, order: "desc" });
      }
      else {
        emit("update:sortBy", null);
      }
      await scrollToIndex(0);
    };

    return {
      props,
      grid,
      columns,
      gridColumns,
      columnFilters,
      isFiltered,
      showToolbar,
      showLoader,
      showNoData,
      scrollToIndex,
      onUpdateSearch,
      onUpdateFilter,
      onResetFilters,
      onToggleSort
    };
  }
});
</script>
