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
        prependIcon="mdi-filter-outline"
        :variant="buttonVariant"
        :color="buttonColor"
        :label="$tr('data-table.filter', 'Filter')"
        v-bind="activatorProps"
      >
        <!-- Le nombre de valeurs cochées, dans une pastille qui n'est pas un bouton. -->
        <template
          v-if="checkedCount > 0"
          #append
        >
          <FSChip
            padding="0 4px"
            :height="16"
            :color="ColorEnum.Primary"
            :label="checkedCountLabel"
            :clickable="false"
          />
        </template>
      </FSButton>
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
        <!-- Sans cadre : aux couleurs du fond du menu. -->
        <FSButton
          variant="full"
          padding="0"
          :color="ColorEnum.Background"
          :aria-label="$tr('data-table.back-to-filters', 'Back to the filters')"
          @click="onBack"
        >
          <template
            #prepend
          >
            <FSIcon
              size="l"
              variant="dark"
              :color="ColorEnum.Dark"
            >
              mdi-chevron-left
            </FSIcon>
          </template>
          <FSText
            font="text-button"
            variant="dark"
          >
            {{ openedColumn.title }}
          </FSText>
        </FSButton>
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
        <FSText
          font="text-button"
          variant="dark"
        >
          {{ $tr("data-table.filter-content", "Filter the content") }}
        </FSText>
        <FSLink
          v-if="checkedCount > 0"
          class="fs-table-menu__action"
          font="text-overline"
          variant="base"
          @click="$emit('clear')"
        >
          {{ $tr("data-table.clear-filters", "Clear filters") }}
        </FSLink>
      </FSRow>
      <FSDivider />
      <FSCol
        gap="16px"
      >
        <FSCard
          v-for="column in columnRows"
          :key="column.key"
          width="100%"
          height="24px"
          :border="false"
          :disableHoverStyle="true"
          @click="onOpen(column.key)"
        >
          <FSRow
            align="center-left"
            gap="24px"
            :wrap="false"
          >
            <FSText
              variant="dark"
            >
              {{ column.title }}
            </FSText>
            <FSRow
              class="fs-table-menu__column-values"
              align="center-right"
              gap="4px"
              :wrap="false"
            >
              <FSText
                font="text-overline"
                variant="soft"
              >
                {{ column.checkedTexts }}
              </FSText>
              <FSIcon
                variant="soft"
                :color="ColorEnum.Dark"
              >
                mdi-chevron-right
              </FSIcon>
            </FSRow>
          </FSRow>
        </FSCard>
      </FSCol>
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from "vue";

import { ColorEnum, type ColorBase } from "@dative-gpi/foundation-shared-components/models";
import { useColors, useTableStyles, type TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSTableFilterMenu from "@dative-gpi/foundation-shared-components/components/lists/FSTableFilterMenu.vue";
import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSLink from "@dative-gpi/foundation-shared-components/components/FSLink.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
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
    FSButton,
    FSCard,
    FSChip,
    FSIcon,
    FSLink,
    FSMenu,
    FSText,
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
    const { getColors } = useColors();

    const lights = getColors(ColorEnum.Light);

    const expanded = ref(false);
    const openedKey = ref<string | null>(null);

    const openedColumn = computed((): TableFiltersColumn | null => props.columns.find(column => column.key === openedKey.value) ?? null);

    const checkedCount = computed((): number => props.columns
      .reduce((count, column) => count + column.options.filter(option => option.checked).length, 0));

    const checkedCountLabel = computed((): string => checkedCount.value.toString());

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

    // Sur fond gris quand le menu est ouvert, en bleu quand un filtre est actif.
    const buttonVariant = computed((): "standard" | "full" => checkedCount.value === 0 && expanded.value ? "full" : "standard");

    const buttonColor = computed((): ColorBase => {
      if (checkedCount.value > 0) {
        return ColorEnum.Primary;
      }
      return expanded.value ? lights.dark : ColorEnum.Light;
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
      ColorEnum,
      tableStyles,
      expanded,
      openedColumn,
      checkedCount,
      checkedCountLabel,
      columnRows,
      buttonVariant,
      buttonColor,
      onOpen,
      onBack
    };
  }
});
</script>
