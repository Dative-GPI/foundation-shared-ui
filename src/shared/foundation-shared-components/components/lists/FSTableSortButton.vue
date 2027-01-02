<template>
  <FSMenu
    scrollStrategy="reposition"
    :closeOnContentClick="false"
    v-model="expanded"
  >
    <template
      #activator="{ props: activatorProps }"
    >
      <FSButton
        :prependIcon="sortIcon"
        :variant="buttonVariant"
        :color="buttonColor"
        :label="$tr('data-table.sort', 'Sort')"
        v-bind="activatorProps"
      />
    </template>
    <FSCol
      class="fs-table-menu"
      gap="8px"
      role="dialog"
      :aria-label="$tr('data-table.sort', 'Sort')"
      :style="tableStyles"
    >
      <FSTableMenuChoices
        :title="$tr('data-table.sort-by', 'Sort by')"
        :choices="columnChoices"
        @select="onSortBy"
      />
      <FSDivider />
      <!-- Sans colonne choisie, le sens ne trie rien : il est désactivé. -->
      <FSTableMenuChoices
        :title="$tr('data-table.sort-order', 'Sort order')"
        :choices="orderChoices"
        :disabled="isOrderDisabled"
        @select="onOrder"
      />
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { ColorEnum, type ColorBase, type FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { useColors, useTableStyles } from "@dative-gpi/foundation-shared-components/composables";

import FSTableMenuChoices, { type TableMenuChoice } from "@dative-gpi/foundation-shared-components/components/lists/FSTableMenuChoices.vue";
import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

/** Une colonne qui trie la liste : sa clé et son titre. */
export interface TableSortColumn {
  key: string;
  title: string;
}

// Le bouton « Trier » des tuiles (maquette « Tri des tuiles ») : la colonne qui trie la liste, puis le sens. Choisir
// une colonne trie dans l'ordre croissant ; la choisir de nouveau retire le tri.
export default defineComponent({
  name: "FSTableSortButton",
  components: {
    FSTableMenuChoices,
    FSDivider,
    FSButton,
    FSMenu,
    FSCol
  },
  props: {
    columns: {
      type: Array as PropType<TableSortColumn[]>,
      required: true
    },
    sortBy: {
      type: Object as PropType<FSDataTableOrder | null>,
      required: false,
      default: null
    }
  },
  emits: {
    "update:sortBy": (order: FSDataTableOrder | null) => order === null || typeof order === "object"
  },
  setup(props, { emit }) {
    const { tableStyles } = useTableStyles();
    const { $tr } = useTranslationsProvider();
    const { getColors } = useColors();

    const lights = getColors(ColorEnum.Light);

    const expanded = ref(false);

    const isSorted = computed((): boolean => props.sortBy?.key != null && props.sortBy.order != null);

    const sortIcon = computed((): string => {
      if (!isSorted.value) {
        return "mdi-swap-vertical";
      }
      return props.sortBy?.order === "desc" ? "mdi-arrow-down" : "mdi-arrow-up";
    });

    const columnChoices = computed((): TableMenuChoice[] => props.columns.map(column => ({
      key: column.key,
      title: column.title,
      isActive: isSorted.value && props.sortBy?.key === column.key
    })));

    const orderChoices = computed(() => [
      { order: "asc" as const, title: $tr("data-table.sort-asc", "From A to Z") },
      { order: "desc" as const, title: $tr("data-table.sort-desc", "From Z to A") }
    ].map(choice => ({
      key: choice.order,
      title: choice.title,
      isActive: isSorted.value && props.sortBy?.order === choice.order
    })));

    const isOrderDisabled = computed((): boolean => props.sortBy == null);

    // Sur fond gris quand le menu est ouvert.
    const buttonVariant = computed((): "standard" | "full" => expanded.value ? "full" : "standard");

    const buttonColor = computed((): ColorBase => expanded.value ? lights.dark : ColorEnum.Light);

    const onSortBy = (key: string): void => {
      if (isSorted.value && props.sortBy?.key === key) {
        emit("update:sortBy", null);
      }
      else {
        emit("update:sortBy", { key, order: props.sortBy?.order ?? "asc" });
      }
    };

    const onOrder = (key: string): void => {
      if (props.sortBy?.key != null) {
        emit("update:sortBy", { key: props.sortBy.key, order: key === "desc" ? "desc" : "asc" });
      }
    };

    return {
      props,
      ColorEnum,
      tableStyles,
      expanded,
      sortIcon,
      columnChoices,
      orderChoices,
      isOrderDisabled,
      buttonVariant,
      buttonColor,
      onSortBy,
      onOrder
    };
  }
});
</script>
