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
      @click:row="onClickRow"
      @auxclick:row="onAuxclickRow"
    >
      <template
        #header="{ header }"
      >
        <template
          v-if="header.isSelection"
        >
          <FSTooltip
            v-if="isMultiple"
            :disabled="isBelowSelectAllLimit"
            :text="$tr('data-table.select-all-limit', 'Select all is limited to {0} elements', selectAllLimit)"
          >
            <template
              #activator="{ props: activatorProps }"
            >
              <FSRow
                width="hug"
                v-bind="activatorProps"
              >
                <FSCheckbox
                  :modelValue="allSelected"
                  :indeterminate="someSelected"
                  :disabled="isSelectAllDisabled"
                  @update:modelValue="onToggleAll"
                />
              </FSRow>
            </template>
          </FSTooltip>
        </template>
        <FSButton
          v-else-if="header.sortable"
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
      <template
        #[selectionCellSlot]="{ item }"
      >
        <FSCheckbox
          :modelValue="selected[item.id]"
          @update:modelValue="onToggleRow(item)"
        />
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
    <FSRow
      v-if="showSelectionCount"
      gap="2px"
    >
      <template
        v-if="allSelected"
      >
        <FSText
          font="text-button"
        >
          {{ $tr("data-table.all-selected-bold", "Warning:") }}
        </FSText>
        <FSText>
          {{ $tr("data-table.all-selected-regular", "All elements selected") }}
        </FSText>
      </template>
      <FSText
        v-else
      >
        {{ $tr("data-table.some-selected", "{0} element(s) selected", selectionCount) }}
      </FSText>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import _ from "lodash";
import { computed, defineComponent, ref, type PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";

import type { FSDataTableColumn, FSDataTableFilter, FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { useTableColumns, type TableFilters, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { SELECT_ALL_LIMIT } from "@dative-gpi/foundation-shared-components/utils";
import { useRouting } from "@dative-gpi/foundation-shared-services/composables";

import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSFilterButton from "@dative-gpi/foundation-shared-components/components/lists/FSFilterButton.vue";
import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";
import FSTooltip from "@dative-gpi/foundation-shared-components/components/FSTooltip.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSLoader from "@dative-gpi/foundation-shared-components/components/FSLoader.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

type ShownColumn = FSDataTableColumn & { value: string };

// La colonne des cases à cocher, avant les autres quand les lignes se sélectionnent. Elle ne se trie pas.
const SELECTION_COLUMN = { value: "data-table-select", text: null, width: 48, grow: false, sortable: false, sort: null, sortIcon: null, isSelection: true };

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
    FSCheckbox,
    FSTooltip,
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
    modelValue: {
      // Les `id` des lignes sélectionnées.
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    },
    selectable: {
      type: Boolean,
      required: false,
      default: true
    },
    singleSelect: {
      type: Boolean,
      required: false,
      default: false
    },
    itemTo: {
      // La page qu'ouvre un clic sur une ligne. Sans elle, la table lève `click:row`.
      // `any` : la ligne est celle du consommateur, dont le type ne peut pas être exprimé (voir `items`).
      type: [Function, null] as PropType<((item: any) => RouteLocationRaw) | null>,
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
  // `update:modelValue` : l'utilisateur a coché ou décoché une ligne, ou vidé la sélection.
  // `select:all` : l'utilisateur a coché « Tout sélectionner ». La liste sélectionne ses lignes : en mode serveur, elle
  // seule les connaît toutes.
  // `click:row` : un clic sur une ligne (la ligne), quand elle n'ouvre pas de page (`itemTo`).
  emits: ["update:range", "update:search", "update:filters", "update:sortBy", "update:modelValue", "select:all", "click:row"],
  setup(props, { emit }) {
    const { columns } = useTableColumns(() => props.headers);
    const { handleRoutingEvent } = useRouting();

    const grid = ref<InstanceType<typeof FSVirtualGrid> | null>(null);

    // Les colonnes de la grille, avec le sens de leur tri, après celle des cases à cocher.
    const gridColumns = computed(() => {
      const shown = columns.value.map(column => ({ ...column, ...SORTS[orderOf(column.value)], isSelection: false }));
      return props.selectable ? [SELECTION_COLUMN, ...shown] : shown;
    });

    const isMultiple = computed((): boolean => !props.singleSelect);

    // Les ids sélectionnés, pour cocher une ligne d'une simple lecture. Sans prototype : un id ne peut pas tomber sur un
    // champ hérité (`constructor`).
    const selected = computed((): Record<string, boolean> => {
      const ids: Record<string, boolean> = Object.create(null);
      props.modelValue.forEach((id) => {
        ids[id] = true;
      });
      return ids;
    });

    // Les lignes cochées. Une ligne pas encore reçue (mode serveur) ne l'est pas : la case « Tout sélectionner » n'est
    // cochée qu'une fois toutes les lignes reçues, ce que demande justement « Tout sélectionner ».
    const selectedRowsCount = computed((): number => props.items.filter(item => item != null && selected.value[item.id]).length);

    const allSelected = computed((): boolean => props.items.length > 0 && selectedRowsCount.value === props.items.length);

    const someSelected = computed((): boolean => selectedRowsCount.value > 0 && !allSelected.value);

    // Au-delà, la case « Tout sélectionner » est désactivée, et une info-bulle dit pourquoi (D18).
    const isBelowSelectAllLimit = computed((): boolean => props.items.length <= SELECT_ALL_LIMIT);

    // Sans ligne, la case ne sert à rien. Pendant un chargement non plus : la liste affichée n'est pas encore celle
    // qu'elle sélectionnerait.
    const isSelectAllDisabled = computed((): boolean => props.loading || props.items.length === 0 || !isBelowSelectAllLimit.value);

    const showSelectionCount = computed((): boolean => props.modelValue.length > 0);

    const selectionCount = computed((): string => props.modelValue.length.toString());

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

    // Cocher une ligne l'ajoute à la sélection, ou la remplace quand on n'en sélectionne qu'une. La décocher l'en retire.
    const onToggleRow = (item: { id: string }): void => {
      if (selected.value[item.id]) {
        emit("update:modelValue", props.modelValue.filter(id => id !== item.id));
      }
      else {
        emit("update:modelValue", props.singleSelect ? [item.id] : [...props.modelValue, item.id]);
      }
    };

    // Toutes les lignes cochées, la case vide la sélection. Sinon, c'est la liste qui sélectionne ses lignes.
    const onToggleAll = (): void => {
      if (allSelected.value) {
        emit("update:modelValue", []);
      }
      else {
        emit("select:all");
      }
    };

    // Un clic sur une ligne ouvre sa page, dans un nouvel onglet avec Ctrl ou Cmd. Sans page, la table le signale.
    const onClickRow = (item: unknown, event: MouseEvent): void => {
      if (props.itemTo) {
        handleRoutingEvent(event, props.itemTo(item), true);
      }
      else {
        emit("click:row", item);
      }
    };

    // Un clic de la molette ouvre la page dans un nouvel onglet ; les autres boutons ne font rien.
    const onAuxclickRow = (item: unknown, event: MouseEvent): void => {
      if (props.itemTo) {
        handleRoutingEvent(event, props.itemTo(item));
      }
    };

    return {
      props,
      grid,
      columns,
      gridColumns,
      selectionCellSlot: `cell.${SELECTION_COLUMN.value}`,
      selectAllLimit: SELECT_ALL_LIMIT.toString(),
      columnFilters,
      isFiltered,
      isMultiple,
      selected,
      allSelected,
      someSelected,
      isBelowSelectAllLimit,
      isSelectAllDisabled,
      showToolbar,
      showLoader,
      showNoData,
      showSelectionCount,
      selectionCount,
      scrollToIndex,
      onUpdateSearch,
      onUpdateFilter,
      onResetFilters,
      onToggleSort,
      onToggleRow,
      onToggleAll,
      onClickRow,
      onAuxclickRow
    };
  }
});
</script>
