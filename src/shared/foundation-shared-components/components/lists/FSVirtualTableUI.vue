<template>
  <FSCol>
    <FSRow
      v-if="showToolbar"
    >
      <slot
        name="prepend-toolbar"
      />
      <FSSearchField
        v-if="props.showSearch"
        :hideHeader="true"
        :modelValue="props.search"
        @update:modelValue="onUpdateSearch"
      />
      <FSButton
        v-if="hasFilters"
        prependIcon="mdi-filter-variant"
        :variant="filtersButtonVariant"
        :aria-pressed="props.showFilters"
        :aria-label="$tr('data-table.show-filters', 'Filters')"
        @click="onToggleFilters"
      />
      <slot
        name="toolbar"
      />
      <slot
        name="append-toolbar"
      />
      <FSOptionGroup
        v-if="canChangeMode"
        variant="slide"
        :values="modeOptions"
        :singleColor="true"
        :required="true"
        :modelValue="actualMode"
        @update:modelValue="$emit('update:mode', $event)"
      />
    </FSRow>
    <FSRow
      v-if="showFiltersRow"
    >
      <template
        v-if="props.showFilters"
      >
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
      </template>
      <FSHiddenButton
        v-if="showHiddenButton"
        :headers="hiddenHeaders"
        @update:show="onShowColumn"
      />
    </FSRow>
    <FSVirtualGrid
      v-if="isTable"
      ref="grid"
      :items="rows"
      :columns="gridColumns"
      :rowHeight="props.rowHeight"
      :height="props.height"
      :aria-busy="props.loading"
      @update:range="onUpdateRange"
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
        <slot
          v-else
          :name="header.headerSlot"
          v-bind="{ header }"
        >
          <FSRow
            align="center-left"
            :wrap="false"
          >
            <slot
              :name="header.prependSlot"
              v-bind="{ header }"
            />
            <slot
              :name="header.titleSlot"
              v-bind="{ header }"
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
            </slot>
            <slot
              :name="header.appendSlot"
              v-bind="{ header }"
            />
            <slot
              :name="header.configurationSlot"
              v-bind="{ header }"
            >
              <FSHeaderButton
                :first="header.isFirst"
                :last="header.isLast"
                @update:hide="onHideColumn(header.value)"
                @update:left="onMoveColumn(header.value, -1)"
                @update:right="onMoveColumn(header.value, 1)"
              />
            </slot>
          </FSRow>
        </slot>
      </template>
      <!--
        Le séparateur d'un groupe remplace les cellules de sa ligne. Pour une autre ligne, ce slot ne rend rien : la grille
        affiche alors ses cellules, par les slots `cell.*` ci-dessous.
      -->
      <template
        #row="{ item: row }"
      >
        <template
          v-if="isGroupRow(row)"
        >
          <div
            v-for="column in gridColumns"
            :key="column.value"
            role="cell"
            class="fs-virtual-grid__cell"
          >
            <FSCheckbox
              v-if="column.isSelection && showGroupSelection"
              :modelValue="groupSelection[row.id].all"
              :indeterminate="groupSelection[row.id].some"
              @update:modelValue="onToggleGroup(row)"
            />
            <slot
              v-else-if="column.value === groupColumn"
              name="group-header"
              v-bind="{ item: row }"
            >
              <slot
                name="group-header-title"
                v-bind="{ item: row }"
              >
                {{ row.value }}
              </slot>
            </slot>
          </div>
        </template>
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
    <FSVirtualWrap
      v-else
      ref="wrap"
      :items="props.items"
      :itemWidth="props.tileWidth"
      :itemHeight="props.tileHeight"
      :height="props.height"
      :aria-busy="props.loading"
      @update:range="$emit('update:range', $event)"
      @click:item="onClickRow"
      @auxclick:item="onAuxclickRow"
    >
      <template
        #item="{ item }"
      >
        <slot
          name="item.tile"
          v-bind="{ item, toggleSelect: onToggleRow }"
        >
          <FSDataIteratorItem
            :headers="tileHeaders"
            :item="item"
            :modelValue="selected[item.id]"
            :width="props.tileWidth"
            @update:modelValue="onToggleRow(item)"
          >
            <template
              v-for="column in tileColumns"
              #[column.itemSlot]="{ item: tileItem }"
            >
              <slot
                :name="column.itemSlot"
                v-bind="{ item: tileItem }"
              >
                {{ tileItem[column.value] }}
              </slot>
            </template>
            <template
              #item.top="topProps"
            >
              <slot
                name="item.top"
                v-bind="topProps"
              />
            </template>
            <template
              #item.bottom="bottomProps"
            >
              <slot
                name="item.bottom"
                v-bind="bottomProps"
              />
            </template>
          </FSDataIteratorItem>
        </slot>
      </template>
      <template
        #placeholder
      >
        <FSLoader
          aria-hidden="true"
          width="100%"
          :height="props.tileHeight"
        />
      </template>
    </FSVirtualWrap>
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
import { computed, defineComponent, ref } from "vue";

import type { FSDataTableColumn, FSDataTableFilter } from "@dative-gpi/foundation-shared-components/models";
import { isGroupRow, useTableColumns, useTableGroups, type TableGroupRow, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { SELECT_ALL_LIMIT, type VirtualRange } from "@dative-gpi/foundation-shared-components/utils";
import { useRouting } from "@dative-gpi/foundation-shared-services/composables";
import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import FSDataIteratorItem from "@dative-gpi/foundation-shared-components/components/lists/FSDataIteratorItem.vue";
import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSVirtualWrap from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualWrap.vue";
import FSHeaderButton from "@dative-gpi/foundation-shared-components/components/lists/FSHeaderButton.vue";
import FSHiddenButton from "@dative-gpi/foundation-shared-components/components/lists/FSHiddenButton.vue";
import FSFilterButton from "@dative-gpi/foundation-shared-components/components/lists/FSFilterButton.vue";
import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import FSOptionGroup from "@dative-gpi/foundation-shared-components/components/FSOptionGroup.vue";
import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";
import FSTooltip from "@dative-gpi/foundation-shared-components/components/FSTooltip.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSLoader from "@dative-gpi/foundation-shared-components/components/FSLoader.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

import { virtualTableUIEmitsDefinition, virtualTableUIPropsDefinition, type VirtualTableMode } from "./virtualTableUIDefinition";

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
// lignes, d'un coup (`useClientTable`) ou par blocs (`useServerTable`), et les cherche, les filtre, les trie et les
// groupe. La table ne sait pas comment. Les colonnes et l'affichage (filtres, tableau ou tuiles) se changent par des
// événements : `FSVirtualTable` les enregistre pour l'utilisateur.
export default defineComponent({
  name: "FSVirtualTableUI",
  components: {
    FSDataIteratorItem,
    FSVirtualGrid,
    FSVirtualWrap,
    FSHeaderButton,
    FSHiddenButton,
    FSFilterButton,
    FSSearchField,
    FSOptionGroup,
    FSCheckbox,
    FSTooltip,
    FSButton,
    FSLoader,
    FSChip,
    FSText,
    FSCol,
    FSRow
  },
  props: virtualTableUIPropsDefinition,
  emits: virtualTableUIEmitsDefinition,
  setup(props, { emit, slots }) {
    const { columns, hiddenHeaders, hide, show, move } = useTableColumns(() => props.headers);
    const { rows, itemRange, rowIndex } = useTableGroups(() => props.items, () => props.groupBy);
    const { handleRoutingEvent } = useRouting();
    const { $tr } = useTranslationsProvider();

    const grid = ref<InstanceType<typeof FSVirtualGrid> | null>(null);
    const wrap = ref<InstanceType<typeof FSVirtualWrap> | null>(null);

    // Le tableau ou les tuiles ; quand l'un est désactivé, l'autre.
    const actualMode = computed((): VirtualTableMode => props.disableTable ? "iterator" : props.disableIterator ? "table" : props.mode);

    const isTable = computed((): boolean => actualMode.value === "table");

    const canChangeMode = computed((): boolean => !props.disableTable && !props.disableIterator);

    // Les colonnes de la grille, avec le sens de leur tri et les noms des slots de leur en-tête, après celle des cases à
    // cocher.
    const gridColumns = computed(() => {
      const shown = columns.value.map(column => ({
        ...column,
        ...SORTS[orderOf(column.value)],
        prependSlot: `${column.headerSlot}-prepend`,
        titleSlot: `${column.headerSlot}-title`,
        appendSlot: `${column.headerSlot}-append`,
        configurationSlot: `${column.headerSlot}-configuration`,
        isSelection: false
      }));
      return props.selectable ? [SELECTION_COLUMN, ...shown] : shown;
    });

    // Le libellé d'un groupe se lit dans la première colonne affichée.
    const groupColumn = computed((): string | null => columns.value[0]?.value ?? null);

    // Les colonnes d'une tuile, sans celles que la liste leur retire.
    const tileColumns = computed(() => columns.value.filter(column => !props.sneakyHeaders.includes(column.value)));

    const tileHeaders = computed((): FSDataTableColumn[] => props.headers
      .filter(header => header.value != null && tileColumns.value.some(column => column.value === header.value))
      .sort((a, b) => a.index - b.index));

    const modeOptions = computed(() => [
      { id: "table", prependIcon: "mdi-format-list-bulleted", label: $tr("data-table.table-mode", "Table") },
      { id: "iterator", prependIcon: "mdi-view-grid-outline", label: $tr("data-table.tiles-mode", "Tiles") }
    ]);

    const isMultiple = computed((): boolean => !props.singleSelect);

    const showGroupSelection = computed((): boolean => isMultiple.value && props.selectableGroups);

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

    // Pour chaque groupe, si toutes ses lignes reçues sont cochées, ou seulement certaines.
    const groupSelection = computed((): Record<string, { all: boolean, some: boolean }> => {
      if (!showGroupSelection.value) {
        return {};
      }
      return Object.fromEntries(rows.value.filter(isGroupRow).map((group) => {
        const ids = groupIds(group);
        const count = ids.filter(id => selected.value[id]).length;
        return [group.id, { all: count > 0 && count === ids.length, some: count > 0 && count < ids.length }];
      }));
    });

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

    const hasFilters = computed((): boolean => columnFilters.value.length > 0);

    const filtersButtonVariant = computed((): "full" | "standard" => props.showFilters ? "full" : "standard");

    const isFiltered = computed((): boolean => Object.values(props.filters).some(values => values.some(value => value.hidden)));

    const showHiddenButton = computed((): boolean => isTable.value && hiddenHeaders.value.length > 0);

    const showFiltersRow = computed((): boolean => (props.showFilters && hasFilters.value) || showHiddenButton.value);

    const showToolbar = computed((): boolean => props.showSearch || hasFilters.value || canChangeMode.value
      || slots["prepend-toolbar"] != null || slots["toolbar"] != null || slots["append-toolbar"] != null);

    const showLoader = computed((): boolean => props.loading && props.items.length === 0);

    // Jamais avant la réponse : une liste qui se charge n'est pas encore une liste vide.
    const showNoData = computed((): boolean => !props.loading && props.items.length === 0);

    // Le sens du tri d'une colonne, `none` si la liste n'est pas triée par elle.
    const orderOf = (key: string): keyof typeof SORTS => props.sortBy?.key === key && props.sortBy.order ? props.sortBy.order : "none";

    // Les ids des lignes reçues d'un groupe.
    const groupIds = (group: TableGroupRow): string[] => _.compact(props.items.slice(group.first, group.end)).map(item => item.id);

    // Amène la ligne `index` de la liste dans la zone visible, même si elle n'est pas rendue.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      if (isTable.value) {
        await grid.value?.scrollToIndex(rowIndex(index), options);
      }
      else {
        await wrap.value?.scrollToIndex(index, options);
      }
    };

    // La grille compte ses lignes, séparateurs de groupes compris ; la liste compte les siennes.
    const onUpdateRange = (range: VirtualRange): void => {
      emit("update:range", itemRange(range));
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

    const onToggleFilters = (): void => {
      emit("update:showFilters", !props.showFilters);
    };

    // Masquer une colonne remet ses filtres à zéro : on ne filtre pas sur ce qu'on ne voit pas.
    const onHideColumn = (key: string): void => {
      emit("update:headers", hide(key));
      const values = props.filters[key];
      if (values != null && values.some(value => value.hidden)) {
        emit("update:filters", { ...props.filters, [key]: values.map(value => ({ ...value, hidden: false })) });
      }
    };

    const onShowColumn = (header: FSDataTableColumn): void => {
      if (header.value != null) {
        emit("update:headers", show(header.value));
      }
    };

    const onMoveColumn = (key: string, direction: -1 | 1): void => {
      emit("update:headers", move(key, direction));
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

    // Toutes les lignes du groupe cochées, la case les retire de la sélection ; sinon, elle les y ajoute.
    const onToggleGroup = (group: TableGroupRow): void => {
      const ids = groupIds(group);
      if (groupSelection.value[group.id]?.all) {
        emit("update:modelValue", props.modelValue.filter(id => !ids.includes(id)));
      }
      else {
        emit("update:modelValue", _.union(props.modelValue, ids));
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

    // Un clic sur une ligne ouvre sa page, dans un nouvel onglet avec Ctrl ou Cmd. Sans page, la table le signale. Un
    // séparateur de groupe n'ouvre rien.
    const onClickRow = (item: unknown, event: MouseEvent): void => {
      if (isGroupRow(item)) {
        return;
      }
      if (props.itemTo) {
        handleRoutingEvent(event, props.itemTo(item), true);
      }
      else {
        emit("click:row", item);
      }
    };

    // Un clic de la molette ouvre la page dans un nouvel onglet ; les autres boutons ne font rien.
    const onAuxclickRow = (item: unknown, event: MouseEvent): void => {
      if (props.itemTo && !isGroupRow(item)) {
        handleRoutingEvent(event, props.itemTo(item));
      }
    };

    return {
      props,
      grid,
      wrap,
      rows,
      columns,
      gridColumns,
      groupColumn,
      tileColumns,
      tileHeaders,
      hiddenHeaders,
      actualMode,
      isTable,
      canChangeMode,
      modeOptions,
      selectionCellSlot: `cell.${SELECTION_COLUMN.value}`,
      selectAllLimit: SELECT_ALL_LIMIT.toString(),
      columnFilters,
      hasFilters,
      filtersButtonVariant,
      isFiltered,
      isMultiple,
      showGroupSelection,
      selected,
      allSelected,
      someSelected,
      groupSelection,
      isBelowSelectAllLimit,
      isSelectAllDisabled,
      showHiddenButton,
      showFiltersRow,
      showToolbar,
      showLoader,
      showNoData,
      showSelectionCount,
      selectionCount,
      isGroupRow,
      scrollToIndex,
      onUpdateRange,
      onUpdateSearch,
      onUpdateFilter,
      onResetFilters,
      onToggleSort,
      onToggleFilters,
      onHideColumn,
      onShowColumn,
      onMoveColumn,
      onToggleRow,
      onToggleGroup,
      onToggleAll,
      onClickRow,
      onAuxclickRow
    };
  }
});
</script>
