<template>
  <FSCol
    class="fs-virtual-table"
    gap="16px"
    :style="rootStyles"
  >
    <FSRow
      v-if="showToolbar"
      class="fs-virtual-table__toolbar"
    >
      <FSRow
        class="fs-virtual-table__toolbar-start"
        width="hug"
        gap="8px"
      >
        <slot
          name="prepend-toolbar"
        />
        <FSSearchField
          v-if="props.showSearch"
          class="fs-virtual-table__search"
          :hideHeader="true"
          :modelValue="props.search"
          @update:modelValue="onUpdateSearch"
        />
        <FSTableSortButton
          v-if="showSortButton"
          :columns="sortColumns"
          :sortBy="props.sortBy"
          @update:sortBy="onUpdateSortBy"
        />
        <FSTableFiltersButton
          v-if="showFiltersButton"
          :columns="columnFilters"
          @update:options="onUpdateFilter"
          @clear="onResetFilters"
        >
          <template
            v-for="column in columnFilters"
            #[column.optionSlot]="optionProps"
          >
            <slot
              :name="column.optionSlot"
              v-bind="optionProps"
            />
          </template>
        </FSTableFiltersButton>
        <slot
          name="toolbar"
        />
      </FSRow>
      <!-- Au bout de la barre : ce que le parent y ajoute (une période), puis le tableau ou les tuiles. -->
      <slot
        name="append-toolbar"
      />
      <!-- Le cadre gris foncé des autres contrôles de la barre (recherche, « Filtrer »). -->
      <FSOptionGroup
        v-if="canChangeMode"
        role="group"
        :borderColor="lights.dark"
        :aria-label="$tr('data-table.display', 'Display')"
      >
        <FSOptionItem
          v-for="mode in modeButtons"
          :key="mode.id"
          :icon="mode.icon"
          :variant="mode.variant"
          :color="mode.color"
          :aria-label="mode.label"
          :aria-pressed="mode.isActive"
          @click="onUpdateMode(mode.id)"
        />
      </FSOptionGroup>
    </FSRow>
    <FSRow
      v-if="recallColumns.length > 0"
      class="fs-virtual-table__recall"
      :wrap="false"
    >
      <FSRow
        class="fs-virtual-table__recall-columns"
      >
        <FSRow
          v-for="column in recallColumns"
          :key="column.key"
          class="fs-virtual-table__recall-column"
          width="hug"
          :wrap="false"
        >
          <FSText
            font="text-overline"
            variant="soft"
          >
            {{ column.label }}
          </FSText>
          <FSChip
            v-for="chip in column.chips"
            :key="chip.key"
            appendIcon="mdi-close"
            padding="0 8px 0 16px"
            :color="ColorEnum.Light"
            :label="chip.text"
            :aria-label="chip.removeLabel"
            @click="onUncheck(column.key, chip.value)"
          />
          <FSChip
            v-if="column.more"
            padding="0 8px"
            :color="ColorEnum.Light"
            :label="column.more"
            :clickable="false"
          />
        </FSRow>
      </FSRow>
      <!-- Contour et texte gris foncé (maquette), sur le fond de la table. -->
      <FSChip
        padding="0 16px 0 8px"
        variant="background"
        :color="ColorEnum.Light"
        :borderColor="darks.soft"
        @click="onResetFilters"
      >
        <template
          #prepend
        >
          <FSIcon
            size="s"
            variant="soft"
            :color="ColorEnum.Dark"
          >
            mdi-close
          </FSIcon>
        </template>
        <FSText
          font="text-overline"
          variant="soft"
        >
          {{ $tr("data-table.clear-filters", "Clear filters") }}
        </FSText>
      </FSChip>
    </FSRow>
    <FSVirtualGrid
      v-if="isTable"
      ref="grid"
      :items="rows"
      :columns="gridColumns"
      :rowHeight="props.rowHeight"
      :itemHeight="rowHeightOf"
      :rowAttrs="rowAttrs"
      :bufferHeight="bufferHeight"
      :height="props.height"
      :aria-busy="props.loading"
      @update:range="onUpdateRange"
      @resize:columns="onResizeColumns"
      @move:column="onMoveColumn"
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
                  :color="ColorEnum.Dark"
                  :modelValue="allSelected"
                  :indeterminate="someSelected"
                  :disabled="isSelectAllDisabled"
                  @update:modelValue="onToggleAll"
                />
              </FSRow>
            </template>
          </FSTooltip>
        </template>
        <FSTableHiddenColumns
          v-else-if="header.isHiddenColumns"
          :columns="hiddenColumns"
          @show="onShowColumns"
        />
        <!-- Tout est sélectionné : un message remplace l'en-tête des colonnes. -->
        <template
          v-else-if="allSelected"
        >
          <FSText
            v-if="header.isFirst"
            class="fs-virtual-table__all-selected"
            variant="dark"
            :ellipsis="false"
          >
            {{ $tr("data-table.all-selected-count", "Warning: all elements are selected ({0} elements)", selectionCount) }}
          </FSText>
          <!-- Un élément vide : sans lui, la grille afficherait le titre de la colonne. -->
          <span
            v-else
          />
        </template>
        <!--
          Une colonne en icône seule (`icon`) : l'icône et un chevron, qui ouvrent le menu de la colonne (son tri, son
          filtre, la masquer), avec un point bleu au-dessus de l'icône quand elle est triée ou filtrée. Sans rien à y faire,
          l'icône seule.
        -->
        <slot
          v-else-if="header.icon"
          :name="header.headerSlot"
          v-bind="{ header }"
        >
          <FSRow
            :class="header.headerClasses"
            gap="8px"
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
              <FSTableColumnMenu
                v-if="header.hasMenu"
                :title="header.name"
                :icon="header.icon"
                :sortable="header.sortable"
                :sortOrder="header.order"
                :options="header.filterOptions"
                :hideable="header.hideable"
                @update:sortOrder="onUpdateColumnSort(header.value, $event)"
                @update:options="onUpdateFilter(header.value, $event)"
                @hide="onHideColumn(header.value)"
              >
                <template
                  #option="optionProps"
                >
                  <slot
                    :name="header.filterSlot"
                    v-bind="optionProps"
                  />
                </template>
              </FSTableColumnMenu>
              <!-- Le nom de la colonne pour les lecteurs d'écran : Vuetify leur cache l'icône (`aria-hidden`). -->
              <FSRow
                v-else
                width="hug"
                role="img"
                :aria-label="header.name"
              >
                <FSIcon
                  size="l"
                  variant="dark"
                  :color="ColorEnum.Dark"
                >
                  {{ header.icon }}
                </FSIcon>
              </FSRow>
            </slot>
            <slot
              :name="header.appendSlot"
              v-bind="{ header }"
            />
          </FSRow>
        </slot>
        <slot
          v-else
          :name="header.headerSlot"
          v-bind="{ header }"
        >
          <FSRow
            :class="header.headerClasses"
            :wrap="false"
          >
            <FSRow
              class="fs-virtual-table__header-title"
              width="hug"
              gap="8px"
              :wrap="false"
            >
              <slot
                :name="header.prependSlot"
                v-bind="{ header }"
              />
              <!--
                Sans cadre : aux couleurs du fond de l'en-tête. Son titre a la couleur des autres. Remplacé par son slot (une
                icône), il reste dans le bouton : il trie aussi.
              -->
              <FSButton
                v-if="header.sortable"
                class="fs-table-header-button"
                variant="full"
                padding="0"
                :color="ColorEnum.Background"
                :aria-label="header.text"
                @click="onToggleSort(header.value)"
              >
                <slot
                  :name="header.titleSlot"
                  v-bind="{ header }"
                >
                  <FSText
                    variant="dark"
                  >
                    {{ header.text }}
                  </FSText>
                </slot>
                <template
                  #append
                >
                  <FSIcon
                    size="s"
                    :class="header.sortClasses"
                    :color="header.sortColor"
                  >
                    {{ header.sortIcon }}
                  </FSIcon>
                </template>
              </FSButton>
              <slot
                v-else
                :name="header.titleSlot"
                v-bind="{ header }"
              >
                <FSText
                  variant="dark"
                >
                  {{ header.text }}
                </FSText>
              </slot>
              <slot
                :name="header.appendSlot"
                v-bind="{ header }"
              />
            </FSRow>
            <FSTableColumnFilter
              v-if="header.filter"
              :title="header.filter.title"
              :options="header.filter.options"
              @update:options="onUpdateFilter(header.value, $event)"
            >
              <template
                #option="optionProps"
              >
                <slot
                  :name="header.filter.optionSlot"
                  v-bind="optionProps"
                />
              </template>
            </FSTableColumnFilter>
            <!-- Les trois points : tout ce qu'on peut faire de la colonne, la masquer compris. -->
            <FSTableColumnMenu
              v-if="header.hasMenu"
              :title="header.name"
              :sortable="header.sortable"
              :sortOrder="header.order"
              :options="header.filterOptions"
              :hideable="header.hideable"
              @update:sortOrder="onUpdateColumnSort(header.value, $event)"
              @update:options="onUpdateFilter(header.value, $event)"
              @hide="onHideColumn(header.value)"
            >
              <template
                #option="optionProps"
              >
                <slot
                  :name="header.filterSlot"
                  v-bind="optionProps"
                />
              </template>
            </FSTableColumnMenu>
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
            role="cell"
            :class="groupClasses"
            :aria-colspan="gridColumns.length"
          >
            <FSCheckbox
              :color="ColorEnum.Dark"
              v-if="showGroupSelection"
              :modelValue="groupSelection[row.id].all"
              :indeterminate="groupSelection[row.id].some"
              @update:modelValue="onToggleGroup(row)"
            />
            <slot
              name="group-header"
              v-bind="{ item: row }"
            >
              <FSChip
                padding="0 16px"
                maxWidth="100%"
                variant="background"
                :color="ColorEnum.Light"
                :clickable="false"
              >
                <slot
                  name="group-header-title"
                  v-bind="{ item: row }"
                >
                  <FSText
                    font="text-overline"
                    variant="dark"
                  >
                    {{ row.value }}
                  </FSText>
                </slot>
              </FSChip>
            </slot>
          </div>
        </template>
      </template>
      <!--
        Le texte d'une cellule passe par `FSText`, comme toute la lib : même police, coupé par « … ». Une colonne qui a son
        slot n'affiche que lui, même vide, dans un élément : sinon la grille afficherait la valeur brute (un objet).
      -->
      <template
        v-for="column in cellColumns"
        #[column.cellSlot]="{ item }"
      >
        <span
          v-if="column.hasSlot"
          class="fs-virtual-table__slot"
        >
          <slot
            :name="column.itemSlot"
            v-bind="{ item }"
          />
        </span>
        <FSText
          v-else
          :key="column.value"
        >
          {{ item[column.value] }}
        </FSText>
      </template>
      <template
        #[selectionCellSlot]="{ item }"
      >
        <FSCheckbox
          :color="ColorEnum.Dark"
          :modelValue="selected[item.id]"
          @update:modelValue="onToggleRow(item)"
        />
      </template>
      <!-- La ligne dit déjà qu'elle attend (`aria-busy`) : sans `aria-hidden`, chaque chargement serait une alerte. -->
      <template
        #placeholder
      >
        <FSLoader
          class="fs-virtual-table__waiting-row"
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
      :gap="tileGap"
      :bufferHeight="tileBufferHeight"
      :height="props.height"
      :aria-busy="props.loading"
      @update:range="onUpdateTilesRange"
      @click:item="onClickRow"
      @auxclick:item="onAuxclickRow"
    >
      <template
        #item="{ item, width }"
      >
        <!-- `width` : la largeur de la case de la tuile, qui s'étire pour remplir la rangée. -->
        <slot
          name="item.tile"
          v-bind="{ item, width, toggleSelect: onToggleRow }"
        >
          <FSDataIteratorItem
            :headers="tileHeaders"
            :item="item"
            :modelValue="selected[item.id]"
            :width="width"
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
    <!-- Un rechargement garde l'ancienne liste : seul un liseré sous l'en-tête le dit (D34). -->
    <div
      v-if="showReloading"
      class="fs-virtual-table__reloading"
      aria-hidden="true"
    />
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
import { computed, defineComponent, ref, type StyleValue } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { ColorEnum, type FSDataTableColumn, type FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { isGroupRow, useBreakpoints, useColors, useTableColumns, useTableGroups, useTableStyles, type TableFilterOption, type TableGroupRow, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { SELECT_ALL_LIMIT, sizeToVar, TABLE_CELL_PADDING, type ColumnMove, type ColumnWidths, type VirtualRange } from "@dative-gpi/foundation-shared-components/utils";
import { useRouting } from "@dative-gpi/foundation-shared-services/composables";

import FSDataIteratorItem from "@dative-gpi/foundation-shared-components/components/lists/FSDataIteratorItem.vue";
import FSTableColumnFilter from "@dative-gpi/foundation-shared-components/components/lists/FSTableColumnFilter.vue";
import FSTableColumnMenu from "@dative-gpi/foundation-shared-components/components/lists/FSTableColumnMenu.vue";
import FSTableFiltersButton from "@dative-gpi/foundation-shared-components/components/lists/FSTableFiltersButton.vue";
import FSTableHiddenColumns from "@dative-gpi/foundation-shared-components/components/lists/FSTableHiddenColumns.vue";
import FSTableSortButton from "@dative-gpi/foundation-shared-components/components/lists/FSTableSortButton.vue";
import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSVirtualWrap from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualWrap.vue";
import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import FSOptionGroup from "@dative-gpi/foundation-shared-components/components/FSOptionGroup.vue";
import FSOptionItem from "@dative-gpi/foundation-shared-components/components/FSOptionItem.vue";
import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";
import FSTooltip from "@dative-gpi/foundation-shared-components/components/FSTooltip.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSLoader from "@dative-gpi/foundation-shared-components/components/FSLoader.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

import { virtualTableUIEmitsDefinition, virtualTableUIPropsDefinition, type VirtualTableMode } from "./virtualTableUIDefinition";

// Une colonne de la table elle-même, et non de la liste : elle garde sa place et sa largeur, sans tri, ni filtre, ni menu.
const TABLE_COLUMN = {
  text: null, grow: false, resizable: false, movable: false, hideable: false, sortable: false, sort: null, sortIcon: null, order: null, sortColor: null,
  sortClasses: [], icon: null, name: "", hasMenu: false, filterOptions: null, filterSlot: "", headerClasses: [], isFirst: false, filter: null
};

// Celle des cases à cocher, avant les autres quand les lignes se sélectionnent.
const SELECTION_COLUMN = {
  ...TABLE_COLUMN, value: "data-table-select", width: 56, align: "end" as const, isSelection: true, isHiddenColumns: false
};

// Celle du bouton qui réaffiche les colonnes masquées, quand il y en a : après les autres, avec lesquelles elle défile. Quand
// elles ne remplissent pas la table, le bouton est au bout.
const HIDDEN_COLUMNS_COLUMN = {
  ...TABLE_COLUMN, value: "data-table-hidden-columns", width: 48, align: "end" as const, fill: true, isSelection: false, isHiddenColumns: true
};

// Le sens d'un tri, celui que choisit le menu d'une colonne en icône, son annonce aux lecteurs d'écran (`aria-sort`) et
// l'icône de son bouton.
const SORTS = {
  asc: { order: "asc", sort: "ascending", sortIcon: "mdi-arrow-up" },
  desc: { order: "desc", sort: "descending", sortIcon: "mdi-arrow-down" },
  none: { order: null, sort: null, sortIcon: "mdi-swap-vertical" }
} as const;

// Les lignes rendues d'avance, de part et d'autre de l'écran, et les rangées de tuiles : une ligne ou une tuile qui arrive à
// l'écran est déjà rendue, son image comprise.
const BUFFER_ROWS = 10;
const BUFFER_TILE_ROWS = 2;

// Une ligne fait 40 px, le séparateur d'un groupe 48 (maquette « Table separator »).
const GROUP_HEIGHT = 48;

// L'écart entre deux tuiles (maquette « Filtres sur tuiles »).
const TILE_GAP = 12;

// Les valeurs cochées d'une colonne rappelées sous la recherche, avant « +N ».
const RECALLED_VALUES = 2;

// La hauteur de la barre d'outils et du rappel des filtres, celle de leurs contrôles (FSSearchField, FSButton, FSChip),
// plus petits sous 1264 px, et l'écart entre eux : le liseré d'un rechargement se place en dessous.
const TOOLBAR_HEIGHT = 40;
const MOBILE_TOOLBAR_HEIGHT = 36;
const RECALL_HEIGHT = 24;
const MOBILE_RECALL_HEIGHT = 20;
const SECTIONS_GAP = 16;

// La table affiche les lignes qu'elle reçoit et lève des événements. La liste qui l'utilise agit : elle charge les
// lignes, d'un coup (`useClientTable`) ou par blocs (`useServerTable`), et les cherche, les filtre, les trie et les
// groupe. La table ne sait pas comment. Son apparence suit la maquette « Data display » (D38).
export default defineComponent({
  name: "FSVirtualTableUI",
  components: {
    FSDataIteratorItem,
    FSTableColumnFilter,
    FSTableColumnMenu,
    FSTableFiltersButton,
    FSTableHiddenColumns,
    FSTableSortButton,
    FSVirtualGrid,
    FSVirtualWrap,
    FSSearchField,
    FSOptionGroup,
    FSOptionItem,
    FSCheckbox,
    FSTooltip,
    FSButton,
    FSLoader,
    FSChip,
    FSIcon,
    FSText,
    FSCol,
    FSRow
  },
  props: virtualTableUIPropsDefinition,
  emits: virtualTableUIEmitsDefinition,
  setup(props, { emit, slots }) {
    const { columns, hiddenColumns, moveColumn, hideColumn, showColumns } = useTableColumns(() => props.headers, () => props.columnWidths);
    const { rows, itemRange, rowIndex } = useTableGroups(() => props.items, () => props.groupBy);
    const { tableStyles } = useTableStyles();
    const { handleRoutingEvent } = useRouting();
    const { $tr } = useTranslationsProvider();
    const { getColors } = useColors();
    const { isMobileSized } = useBreakpoints();

    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const grid = ref<InstanceType<typeof FSVirtualGrid> | null>(null);
    const wrap = ref<InstanceType<typeof FSVirtualWrap> | null>(null);

    // Le tableau ou les tuiles ; quand l'un est désactivé, l'autre.
    const actualMode = computed((): VirtualTableMode => props.disableTable ? "iterator" : props.disableIterator ? "table" : props.mode);

    const isTable = computed((): boolean => actualMode.value === "table");

    const canChangeMode = computed((): boolean => !props.disableTable && !props.disableIterator);

    // Le mode actif sur fond gris, l'autre sur le fond de la barre d'outils (maquette « Switch view »).
    const modeButtons = computed(() => [
      { id: "iterator" as const, icon: "mdi-view-grid-outline", label: $tr("data-table.tiles-mode", "Tiles") },
      { id: "table" as const, icon: "mdi-format-list-bulleted", label: $tr("data-table.table-mode", "Table") }
    ].map((mode) => {
      const isActive = mode.id === actualMode.value;
      return {
        ...mode,
        isActive,
        variant: isActive ? "full" as const : "background" as const,
        color: isActive ? lights.dark : ColorEnum.Light
      };
    }));

    // Pour chaque colonne affichée qui a un filtre, son titre, ses valeurs et le slot de leur affichage.
    const columnFilters = computed(() => columns.value
      .filter(column => column.value in props.filters)
      .map(column => ({
        key: column.value,
        title: column.text ?? column.value,
        options: props.filters[column.value],
        optionSlot: `filter.${column.value}`
      })));

    const hasFilters = computed((): boolean => columnFilters.value.length > 0);

    // Les colonnes de la grille, avec le sens de leur tri, leur filtre et les noms des slots de leur en-tête, entre celle des
    // cases à cocher et celle qui réaffiche les colonnes masquées.
    const gridColumns = computed(() => {
      const shown = columns.value.map(column => {
        const filter = columnFilters.value.find(columnFilter => columnFilter.key === column.value) ?? null;
        return {
          ...column,
          ...SORTS[orderOf(column.value)],
          // Gris clair au repos (« White/Dark » de la maquette), bleu quand la colonne est triée.
          sortColor: orderOf(column.value) === "none" ? lights.dark : ColorEnum.Primary,
          sortClasses: orderOf(column.value) === "none" ? ["fs-table-header-button__mark"] : [],
          // L'en-tête d'une colonne en icône prend la place de son contenu, que la colonne place (`align`).
          headerClasses: column.icon ? ["fs-virtual-table__header", "fs-virtual-table__header--icon"] : ["fs-virtual-table__header"],
          prependSlot: `${column.headerSlot}-prepend`,
          titleSlot: `${column.headerSlot}-title`,
          appendSlot: `${column.headerSlot}-append`,
          filter,
          // Le nom de la colonne, que titre son menu, et que lisent les lecteurs d'écran quand elle n'a qu'une icône.
          name: column.text ?? column.value,
          // Une colonne qui se trie, se filtre ou se masque a son menu ; il montre les valeurs de son filtre, par leur slot.
          hasMenu: column.sortable || filter != null || column.hideable,
          filterOptions: filter?.options ?? null,
          filterSlot: `filter.${column.value}`,
          // Le message « tout est sélectionné » prend la place des en-têtes : rien à déplacer.
          movable: column.movable && !allSelected.value,
          isSelection: false,
          isHiddenColumns: false
        };
      });
      return [
        ...(props.selectable ? [SELECTION_COLUMN] : []),
        ...shown,
        ...(hiddenColumns.value.length > 0 ? [HIDDEN_COLUMNS_COLUMN] : [])
      ];
    });

    // Les colonnes qui trient les tuiles, qui n'ont pas d'en-tête.
    const sortColumns = computed(() => columns.value
      .filter(column => column.sortable)
      .map(column => ({ key: column.value, title: column.text ?? column.value })));

    // Les colonnes de la grille, et si la liste remplace leurs cellules par un slot.
    const cellColumns = computed(() => columns.value.map(column => ({ ...column, hasSlot: slots[column.itemSlot] != null })));

    // En tableau, chaque colonne a son entonnoir, qui montre ses valeurs cochées : ni bouton « Filter » ni rappel sous
    // la recherche (maquette « Filtres sur tableau »). En tuiles, sans en-tête, les boutons et le rappel les remplacent,
    // sauf si le parent masque la recherche : un widget ou un tiroir n'a pas de barre d'outils.
    const showSortButton = computed((): boolean => !isTable.value && props.showSearch && sortColumns.value.length > 0);

    const showFiltersButton = computed((): boolean => !isTable.value && props.showSearch && hasFilters.value);

    // Les colonnes d'une tuile, sans celles que la liste leur retire.
    const tileColumns = computed(() => columns.value.filter(column => !props.sneakyHeaders.includes(column.value)));

    const tileHeaders = computed((): FSDataTableColumn[] => tileColumns.value
      .flatMap(column => props.headers.filter(header => header.value === column.value)));

    const tileGap = computed((): number => TILE_GAP);

    // Les valeurs cochées, rappelées sous la recherche : les premières de chaque colonne, puis combien d'autres.
    const recallColumns = computed(() => isTable.value ? [] : columnFilters.value
      .map((column) => {
        const checked = column.options.filter(option => option.checked);
        return {
          key: column.key,
          label: `${column.title} :`,
          chips: checked.slice(0, RECALLED_VALUES).map((option, index) => ({
            key: index,
            value: option.value,
            text: option.text,
            removeLabel: $tr("data-table.remove-filter", "Remove {0}", option.text)
          })),
          more: checked.length > RECALLED_VALUES ? `+${checked.length - RECALLED_VALUES}` : null,
          count: checked.length
        };
      })
      .filter(column => column.count > 0));

    const isMultiple = computed((): boolean => !props.singleSelect);

    const showGroupSelection = computed((): boolean => props.selectable && isMultiple.value && props.selectableGroups);

    const groupClasses = computed((): string[] => showGroupSelection.value
      ? ["fs-virtual-table__group", "fs-virtual-table__group--selectable"]
      : ["fs-virtual-table__group"]);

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

    const selectionCount = computed((): string => props.modelValue.length.toString());

    const showToolbar = computed((): boolean => props.showSearch || showFiltersButton.value || canChangeMode.value || showSortButton.value
      || slots["prepend-toolbar"] != null || slots["toolbar"] != null || slots["append-toolbar"] != null);

    const showLoader = computed((): boolean => props.loading && props.items.length === 0);

    // Un rechargement : la table garde l'ancienne liste pendant la requête.
    const showReloading = computed((): boolean => props.loading && props.items.length > 0);

    // Le haut de la grille ou des tuiles, sous la barre d'outils et le rappel des filtres ; sous l'en-tête en tableau.
    const reloadingTop = computed((): number => {
      let top = 0;
      if (showToolbar.value) {
        top += (isMobileSized.value ? MOBILE_TOOLBAR_HEIGHT : TOOLBAR_HEIGHT) + SECTIONS_GAP;
      }
      if (recallColumns.value.length > 0) {
        top += (isMobileSized.value ? MOBILE_RECALL_HEIGHT : RECALL_HEIGHT) + SECTIONS_GAP;
      }
      return isTable.value ? top + props.rowHeight : top;
    });

    const rootStyles = computed((): StyleValue => [tableStyles.value, {
      "--fs-virtual-table-reloading-top": sizeToVar(reloadingTop.value),
      "--fs-virtual-table-cell-padding": sizeToVar(TABLE_CELL_PADDING)
    }]);

    // Jamais avant la réponse : une liste qui se charge n'est pas encore une liste vide.
    const showNoData = computed((): boolean => !props.loading && props.items.length === 0);

    // Le sens du tri d'une colonne, `none` si la liste n'est pas triée par elle.
    const orderOf = (key: string): keyof typeof SORTS => props.sortBy?.key === key && props.sortBy.order ? props.sortBy.order : "none";

    // Dix lignes rendues d'avance, au-dessus et au-dessous de l'écran : une ligne qui apparaît (ses images, ses
    // composants) le fait hors de l'écran, sans clignoter au moindre défilement.
    const bufferHeight = computed((): number => props.rowHeight * BUFFER_ROWS);

    const tileBufferHeight = computed((): number => (props.tileHeight + tileGap.value) * BUFFER_TILE_ROWS);

    // Un séparateur de groupe est plus haut qu'une ligne.
    const rowHeightOf = (row: unknown): number => isGroupRow(row) ? GROUP_HEIGHT : props.rowHeight;

    // Le fond d'une ligne (`rowColor`) et le trait à son bord gauche (`rowMarked`). Un séparateur de groupe n'en a pas.
    const rowAttrs = (row: unknown) => {
      const color = props.rowColor == null || isGroupRow(row) ? null : props.rowColor(row);
      if (color == null) {
        return null;
      }
      const colors = getColors(color);
      return {
        class: props.rowMarked != null && props.rowMarked(row) ? "fs-virtual-table__row--marked" : null,
        style: {
          "--fs-virtual-table-row-color": colors.light,
          "--fs-virtual-table-row-marker-color": colors.base
        }
      };
    };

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

    // Ramène en haut de la liste, si elle n'y est pas déjà : un défilement fermerait le menu de filtre encore ouvert et
    // cacherait la barre d'outils sans raison.
    const scrollToStart = async (): Promise<void> => {
      const isAtTop = isTable.value ? grid.value?.isAtTop() : wrap.value?.isAtTop();
      if (!isAtTop) {
        await scrollToIndex(0);
      }
    };

    // La grille compte ses lignes, séparateurs de groupes compris ; la liste compte les siennes.
    const onUpdateRange = (range: VirtualRange): void => {
      emit("update:range", itemRange(range));
    };

    const onUpdateTilesRange = (range: VirtualRange): void => {
      emit("update:range", range);
    };

    const onUpdateMode = (mode: VirtualTableMode): void => {
      emit("update:mode", mode);
    };

    // Une colonne masquée garde la largeur qu'elle avait. Les colonnes de la table elle-même ne sont pas à la liste.
    const onResizeColumns = (widths: ColumnWidths): void => {
      emit("update:columnWidths", { ...props.columnWidths, ..._.omit(widths, [SELECTION_COLUMN.value, HIDDEN_COLUMNS_COLUMN.value]) });
    };

    const onMoveColumn = (move: ColumnMove): void => {
      emit("update:headers", moveColumn(move));
    };

    // Un filtre qu'on ne voit plus ne doit pas continuer à cacher des lignes : masquer une colonne remet le sien à zéro.
    const onHideColumn = async (key: string): Promise<void> => {
      emit("update:headers", hideColumn(key));
      if (props.filters[key]?.some(option => option.checked)) {
        await onUpdateFilter(key, props.filters[key].map(option => ({ ...option, checked: false })));
      }
    };

    const onShowColumns = (keys: string[]): void => {
      emit("update:headers", showColumns(keys));
    };

    // Une recherche, un filtre ou un tri changé par l'utilisateur ramène en haut de la liste.
    const onUpdateSearch = async (value: string | null): Promise<void> => {
      emit("update:search", value);
      await scrollToStart();
    };

    const onUpdateFilter = async (key: string, values: TableFilterOption[]): Promise<void> => {
      emit("update:filters", { ...props.filters, [key]: values });
      await scrollToStart();
    };

    const onUncheck = async (key: string, value: unknown): Promise<void> => {
      await onUpdateFilter(key, props.filters[key].map(option => option.value === value ? { ...option, checked: false } : option));
    };

    const onResetFilters = async (): Promise<void> => {
      emit("update:filters", _.mapValues(props.filters, values => values.map(value => ({ ...value, checked: false }))));
      await scrollToStart();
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
      await scrollToStart();
    };

    // Le tri choisi dans le menu « Trier » des tuiles.
    const onUpdateSortBy = async (value: FSDataTableOrder | null): Promise<void> => {
      emit("update:sortBy", value);
      await scrollToStart();
    };

    // Le menu d'une colonne en icône choisit le sens de son tri, ou le retire.
    const onUpdateColumnSort = async (key: string, order: "asc" | "desc" | null): Promise<void> => {
      await onUpdateSortBy(order != null ? { key, order } : null);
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
      ColorEnum,
      lights,
      darks,
      grid,
      wrap,
      rows,
      cellColumns,
      gridColumns,
      hiddenColumns,
      columnFilters,
      sortColumns,
      tileColumns,
      tileHeaders,
      tileGap,
      recallColumns,
      isTable,
      canChangeMode,
      modeButtons,
      rootStyles,
      selectionCellSlot: `cell.${SELECTION_COLUMN.value}`,
      selectAllLimit: SELECT_ALL_LIMIT.toString(),
      hasFilters,
      showFiltersButton,
      isMultiple,
      showGroupSelection,
      groupClasses,
      selected,
      allSelected,
      someSelected,
      groupSelection,
      isBelowSelectAllLimit,
      isSelectAllDisabled,
      selectionCount,
      showSortButton,
      showToolbar,
      showLoader,
      showReloading,
      showNoData,
      isGroupRow,
      rowHeightOf,
      rowAttrs,
      bufferHeight,
      tileBufferHeight,
      scrollToIndex,
      onUpdateRange,
      onUpdateTilesRange,
      onUpdateMode,
      onResizeColumns,
      onMoveColumn,
      onHideColumn,
      onShowColumns,
      onUpdateSearch,
      onUpdateFilter,
      onUncheck,
      onResetFilters,
      onToggleSort,
      onUpdateSortBy,
      onUpdateColumnSort,
      onToggleRow,
      onToggleGroup,
      onToggleAll,
      onClickRow,
      onAuxclickRow
    };
  }
});
</script>
