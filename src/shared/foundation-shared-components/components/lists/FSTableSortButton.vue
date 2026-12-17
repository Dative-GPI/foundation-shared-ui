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
          {{ sortIcon }}
        </FSIcon>
        <span
          class="text-body"
        >
          {{ $tr("data-table.sort", "Sort") }}
        </span>
      </button>
    </template>
    <FSCol
      class="fs-table-menu"
      gap="8px"
      role="dialog"
      :aria-label="$tr('data-table.sort', 'Sort')"
      :style="tableStyles"
    >
      <span
        class="fs-table-menu__heading text-overline"
      >
        {{ $tr("data-table.sort-by", "Sort by") }}
      </span>
      <button
        v-for="column in columnChoices"
        :key="column.key"
        type="button"
        role="menuitemradio"
        :aria-checked="column.isActive"
        :class="column.classes"
        @click="onSortBy(column.key)"
      >
        <FSIcon
          class="fs-table-menu__mark"
        >
          mdi-check
        </FSIcon>
        <span
          class="text-body"
        >
          {{ column.title }}
        </span>
      </button>
      <FSDivider />
      <span
        class="fs-table-menu__heading text-overline"
      >
        {{ $tr("data-table.sort-order", "Sort order") }}
      </span>
      <button
        v-for="order in orderChoices"
        :key="order.order"
        type="button"
        role="menuitemradio"
        :aria-checked="order.isActive"
        :class="order.classes"
        :disabled="!props.sortBy"
        @click="onOrder(order.order)"
      >
        <FSIcon
          class="fs-table-menu__mark"
        >
          mdi-check
        </FSIcon>
        <span
          class="text-body"
        >
          {{ order.title }}
        </span>
      </button>
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import type { FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { useTableStyles } from "@dative-gpi/foundation-shared-components/composables";

import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

/** Une colonne qui trie la liste : sa clé et son titre. */
export interface TableSortColumn {
  key: string;
  title: string;
}

const choiceClasses = (isActive: boolean): string[] => isActive ? ["fs-table-menu__choice", "fs-table-menu__choice--active"] : ["fs-table-menu__choice"];

// Le bouton « Trier » des tuiles (maquette « Tri des tuiles ») : la colonne qui trie la liste, puis le sens. Choisir
// une colonne trie dans l'ordre croissant ; la choisir de nouveau retire le tri.
export default defineComponent({
  name: "FSTableSortButton",
  components: {
    FSDivider,
    FSIcon,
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

    const expanded = ref(false);

    const isSorted = computed((): boolean => props.sortBy?.key != null && props.sortBy.order != null);

    const sortIcon = computed((): string => {
      if (!isSorted.value) {
        return "mdi-swap-vertical";
      }
      return props.sortBy?.order === "desc" ? "mdi-arrow-down" : "mdi-arrow-up";
    });

    const columnChoices = computed(() => props.columns.map((column) => {
      const isActive = isSorted.value && props.sortBy?.key === column.key;
      return { ...column, isActive, classes: choiceClasses(isActive) };
    }));

    const orderChoices = computed(() => [
      { order: "asc" as const, title: $tr("data-table.sort-asc", "From A to Z") },
      { order: "desc" as const, title: $tr("data-table.sort-desc", "From Z to A") }
    ].map((choice) => {
      const isActive = isSorted.value && props.sortBy?.order === choice.order;
      return { ...choice, isActive, classes: choiceClasses(isActive) };
    }));

    const classes = computed((): string[] => {
      const classNames = ["fs-virtual-table__button"];
      if (expanded.value) {
        classNames.push("fs-virtual-table__button--open");
      }
      return classNames;
    });

    const onSortBy = (key: string): void => {
      if (isSorted.value && props.sortBy?.key === key) {
        emit("update:sortBy", null);
      }
      else {
        emit("update:sortBy", { key, order: props.sortBy?.order ?? "asc" });
      }
    };

    const onOrder = (order: "asc" | "desc"): void => {
      if (props.sortBy?.key != null) {
        emit("update:sortBy", { key: props.sortBy.key, order });
      }
    };

    return {
      props,
      tableStyles,
      expanded,
      sortIcon,
      columnChoices,
      orderChoices,
      classes,
      onSortBy,
      onOrder
    };
  }
});
</script>
