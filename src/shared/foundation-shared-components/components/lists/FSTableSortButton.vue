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
      <FSText
        font="text-overline"
        variant="soft"
      >
        {{ $tr("data-table.sort-by", "Sort by") }}
      </FSText>
      <FSCard
        v-for="column in columnChoices"
        :key="column.key"
        role="menuitemradio"
        padding="6px 8px"
        width="100%"
        :variant="column.variant"
        :color="ColorEnum.Light"
        :border="false"
        :aria-checked="column.isActive"
        @click="onSortBy(column.key)"
      >
        <FSRow
          align="center-left"
          :wrap="false"
        >
          <FSIcon
            variant="dark"
            :class="column.markClasses"
            :color="ColorEnum.Dark"
          >
            mdi-check
          </FSIcon>
          <FSText
            variant="dark"
          >
            {{ column.title }}
          </FSText>
        </FSRow>
      </FSCard>
      <FSDivider />
      <FSText
        font="text-overline"
        variant="soft"
      >
        {{ $tr("data-table.sort-order", "Sort order") }}
      </FSText>
      <!--
        Sans colonne choisie, le sens ne trie rien : désactivé, il n'est plus un bouton. `clickable` ne sert qu'à griser
        son texte : FSCard grise celui d'une carte cliquable désactivée.
      -->
      <FSCard
        v-for="order in orderChoices"
        :key="order.order"
        role="menuitemradio"
        padding="6px 8px"
        width="100%"
        :variant="order.variant"
        :color="ColorEnum.Light"
        :border="false"
        :clickable="true"
        :disabled="isOrderDisabled"
        :aria-checked="order.isActive"
        :aria-disabled="isOrderDisabled"
        @click="onOrder(order.order)"
      >
        <FSRow
          align="center-left"
          :wrap="false"
        >
          <FSIcon
            variant="dark"
            :class="order.markClasses"
            :color="ColorEnum.Dark"
          >
            mdi-check
          </FSIcon>
          <FSText
            variant="dark"
          >
            {{ order.title }}
          </FSText>
        </FSRow>
      </FSCard>
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { ColorEnum, type ColorBase, type FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { useColors, useTableStyles } from "@dative-gpi/foundation-shared-components/composables";

import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

/** Une colonne qui trie la liste : sa clé et son titre. */
export interface TableSortColumn {
  key: string;
  title: string;
}

// Un choix coché sur fond gris, avec la marque devant lui ; les autres gardent la place de la marque.
const choiceStyle = (isActive: boolean) => ({
  variant: isActive ? "full" as const : "background" as const,
  markClasses: isActive ? ["fs-table-menu__mark", "fs-table-menu__mark--checked"] : ["fs-table-menu__mark"]
});

// Le bouton « Trier » des tuiles (maquette « Tri des tuiles ») : la colonne qui trie la liste, puis le sens. Choisir
// une colonne trie dans l'ordre croissant ; la choisir de nouveau retire le tri.
export default defineComponent({
  name: "FSTableSortButton",
  components: {
    FSDivider,
    FSButton,
    FSCard,
    FSIcon,
    FSMenu,
    FSText,
    FSCol,
    FSRow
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

    const columnChoices = computed(() => props.columns.map((column) => {
      const isActive = isSorted.value && props.sortBy?.key === column.key;
      return { ...column, isActive, ...choiceStyle(isActive) };
    }));

    const orderChoices = computed(() => [
      { order: "asc" as const, title: $tr("data-table.sort-asc", "From A to Z") },
      { order: "desc" as const, title: $tr("data-table.sort-desc", "From Z to A") }
    ].map((choice) => {
      const isActive = isSorted.value && props.sortBy?.order === choice.order;
      return { ...choice, isActive, ...choiceStyle(isActive) };
    }));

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

    const onOrder = (order: "asc" | "desc"): void => {
      if (props.sortBy?.key != null) {
        emit("update:sortBy", { key: props.sortBy.key, order });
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
