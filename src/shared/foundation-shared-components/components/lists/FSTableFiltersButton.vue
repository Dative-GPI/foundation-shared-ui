<template>
  <FSMenu
    :closeOnContentClick="false"
    v-model="expanded"
  >
    <template
      #activator="{ props: activatorProps }"
    >
      <button
        type="button"
        :class="classes"
        v-bind="activatorProps"
      >
        <FSIcon>
          mdi-filter-outline
        </FSIcon>
        <span
          class="text-body"
        >
          {{ $tr("data-table.filter", "Filter") }}
        </span>
        <span
          v-if="checkedCount > 0"
          class="fs-virtual-table__count text-overline"
        >
          {{ checkedCount }}
        </span>
      </button>
    </template>
    <FSTableFilterMenu
      v-if="openedColumn"
      :title="openedColumn.title"
      :options="openedColumn.options"
      @update:options="$emit('update:options', openedColumn.key, $event)"
    >
      <template
        #title
      >
        <button
          type="button"
          class="fs-table-menu__back text-button"
          :aria-label="$tr('data-table.back-to-filters', 'Back to the filters')"
          @click="onBack"
        >
          <FSIcon>
            mdi-chevron-left
          </FSIcon>
          {{ openedColumn.title }}
        </button>
      </template>
      <template
        #option="optionProps"
      >
        <slot
          :name="openedColumn.optionSlot"
          v-bind="optionProps"
        />
      </template>
    </FSTableFilterMenu>
    <FSCol
      v-else
      class="fs-table-menu"
      gap="16px"
      role="dialog"
      :aria-label="$tr('data-table.filter-content', 'Filter the content')"
      :style="tableStyles"
    >
      <FSRow
        class="fs-table-menu__title"
        :wrap="false"
      >
        <span
          class="text-button"
        >
          {{ $tr("data-table.filter-content", "Filter the content") }}
        </span>
        <button
          v-if="checkedCount > 0"
          type="button"
          class="fs-table-menu__link text-overline"
          @click="$emit('clear')"
        >
          {{ $tr("data-table.clear-filters", "Clear filters") }}
        </button>
      </FSRow>
      <FSDivider />
      <FSCol
        gap="16px"
      >
        <button
          v-for="column in columnRows"
          :key="column.key"
          type="button"
          class="fs-table-menu__column"
          @click="onOpen(column.key)"
        >
          <span
            class="text-body"
          >
            {{ column.title }}
          </span>
          <span
            class="fs-table-menu__column-values text-overline"
          >
            <span
              class="fs-table-menu__ellipsis"
            >
              {{ column.checkedTexts }}
            </span>
            <FSIcon>
              mdi-chevron-right
            </FSIcon>
          </span>
        </button>
      </FSCol>
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from "vue";

import { useTableStyles, type TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSTableFilterMenu from "@dative-gpi/foundation-shared-components/components/lists/FSTableFilterMenu.vue";
import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

/** Une colonne filtrable, pour le bouton « Filtrer » : sa clé, son titre, ses valeurs et le slot de leur affichage. */
export interface TableFiltersColumn {
  key: string;
  title: string;
  options: TableFilterOption[];
  optionSlot: string;
}

// Le bouton « Filtrer » d'une table (maquette « Filter menu ») : le nombre de valeurs cochées, et un menu à deux niveaux,
// les colonnes filtrables avec le rappel de leurs valeurs cochées, puis les valeurs d'une colonne.
export default defineComponent({
  name: "FSTableFiltersButton",
  components: {
    FSTableFilterMenu,
    FSDivider,
    FSIcon,
    FSMenu,
    FSCol,
    FSRow
  },
  props: {
    columns: {
      type: Array as PropType<TableFiltersColumn[]>,
      required: true
    }
  },
  // `update:options` : les valeurs d'une colonne (sa clé, puis ses valeurs). `clear` : décocher toutes les valeurs.
  // `update:expanded` : le menu s'ouvre ou se ferme.
  emits: {
    "update:options": (key: string, options: TableFilterOption[]) => typeof key === "string" && Array.isArray(options),
    "update:expanded": (expanded: boolean) => typeof expanded === "boolean",
    "clear": () => true
  },
  setup(props, { emit }) {
    const { tableStyles } = useTableStyles();

    const expanded = ref(false);
    const openedKey = ref<string | null>(null);

    const openedColumn = computed((): TableFiltersColumn | null => props.columns.find(column => column.key === openedKey.value) ?? null);

    const checkedCount = computed((): number => props.columns
      .reduce((count, column) => count + column.options.filter(option => option.checked).length, 0));

    // Le rappel des valeurs cochées d'une colonne : les deux premières, puis combien d'autres.
    const columnRows = computed(() => props.columns.map((column) => {
      const checked = column.options.filter(option => option.checked).map(option => option.text);
      const shown = checked.slice(0, 2).join(", ");
      return {
        key: column.key,
        title: column.title,
        checkedTexts: checked.length > 2 ? `${shown} ${checked.length - 2}+` : shown
      };
    }));

    const classes = computed((): string[] => {
      const classNames = ["fs-virtual-table__button"];
      if (checkedCount.value > 0) {
        classNames.push("fs-virtual-table__button--active");
      }
      else if (expanded.value) {
        classNames.push("fs-virtual-table__button--open");
      }
      return classNames;
    });

    const onOpen = (key: string): void => {
      openedKey.value = key;
    };

    const onBack = (): void => {
      openedKey.value = null;
    };

    // Le menu rouvre sur la liste des colonnes.
    watch(expanded, (isExpanded) => {
      if (!isExpanded) {
        openedKey.value = null;
      }
      emit("update:expanded", isExpanded);
    });

    return {
      props,
      tableStyles,
      expanded,
      openedColumn,
      checkedCount,
      columnRows,
      classes,
      onOpen,
      onBack
    };
  }
});
</script>
