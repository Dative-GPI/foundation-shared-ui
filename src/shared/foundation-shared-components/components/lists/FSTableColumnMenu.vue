<template>
  <FSMenu
    scrollStrategy="reposition"
    :closeOnContentClick="false"
    v-model="expanded"
  >
    <template
      #activator="{ props: menuProps }"
    >
      <!-- Une colonne qui a son titre : trois points, au bout de l'en-tête, après l'entonnoir. -->
      <FSButton
        v-if="props.icon == null"
        padding="2px 0"
        variant="full"
        :class="buttonClasses"
        :color="buttonColor"
        :aria-label="$tr('data-table.column-options-of', 'Options of {0}', props.title)"
        v-bind="menuProps"
      >
        <template
          #prepend
        >
          <FSIcon
            class="fs-table-header-button__mark"
            :size="20"
            :color="markColor"
          >
            mdi-dots-vertical
          </FSIcon>
        </template>
      </FSButton>
      <FSButton
        v-else
        padding="2px 3px"
        variant="full"
        :class="buttonClasses"
        :color="buttonColor"
        :aria-label="props.title"
        v-bind="menuProps"
      >
        <template
          #prepend
        >
          <!-- Un point bleu au-dessus de l'icône quand la colonne est triée ou filtrée. -->
          <FSBadge
            :dot="isActive"
          >
            <FSIcon
              size="l"
              variant="dark"
              :color="ColorEnum.Dark"
            >
              {{ props.icon }}
            </FSIcon>
          </FSBadge>
        </template>
        <FSIcon
          class="fs-table-header-button__mark"
          :size="20"
          :color="markColor"
        >
          mdi-chevron-down
        </FSIcon>
      </FSButton>
    </template>
    <!-- Le sens du tri, puis les valeurs du filtre, puis masquer la colonne. -->
    <FSTableFilterMenu
      v-if="props.options"
      :title="props.title"
      :options="props.options"
      @update:options="$emit('update:options', $event)"
    >
      <template
        v-if="props.sortable"
        #before
      >
        <FSTableMenuChoices
          :title="$tr('data-table.sort-order', 'Sort order')"
          :choices="orderChoices"
          @select="onOrder"
        />
        <FSDivider />
      </template>
      <template
        #option="optionProps"
      >
        <slot
          name="option"
          v-bind="optionProps"
        />
      </template>
      <template
        v-if="props.hideable"
        #after
      >
        <FSDivider />
        <FSTableMenuItem
          icon="mdi-eye-off-outline"
          :label="$tr('data-table.hide-column', 'Hide column')"
          @click="onHide"
        />
      </template>
    </FSTableFilterMenu>
    <FSCol
      v-else
      class="fs-table-menu fs-table-menu--narrow"
      gap="8px"
      role="dialog"
      :aria-label="props.title"
      :style="tableStyles"
    >
      <FSTableMenuChoices
        v-if="props.sortable"
        :title="$tr('data-table.sort-order', 'Sort order')"
        :choices="orderChoices"
        @select="onOrder"
      />
      <FSDivider
        v-if="props.sortable && props.hideable"
      />
      <FSTableMenuItem
        v-if="props.hideable"
        icon="mdi-eye-off-outline"
        :label="$tr('data-table.hide-column', 'Hide column')"
        @click="onHide"
      />
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { ColorEnum, type ColorBase } from "@dative-gpi/foundation-shared-components/models";
import { useColors, useTableStyles, type TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSTableMenuChoices, { type TableMenuChoice } from "@dative-gpi/foundation-shared-components/components/lists/FSTableMenuChoices.vue";
import FSTableFilterMenu from "@dative-gpi/foundation-shared-components/components/lists/FSTableFilterMenu.vue";
import FSTableMenuItem from "@dative-gpi/foundation-shared-components/components/lists/FSTableMenuItem.vue";
import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSBadge from "@dative-gpi/foundation-shared-components/components/FSBadge.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

// Le menu d'une colonne de table : le sens de son tri, les valeurs de son filtre, et la masquer. Trois points l'ouvrent, au
// bout de l'en-tête, toujours visibles, gris comme l'entonnoir ; pour une colonne en icône seule, l'icône et un chevron, avec
// un point bleu au-dessus de l'icône quand la colonne est triée ou filtrée. Menu ouvert, le bouton est sur fond gris.
export default defineComponent({
  name: "FSTableColumnMenu",
  components: {
    FSTableMenuChoices,
    FSTableFilterMenu,
    FSTableMenuItem,
    FSDivider,
    FSBadge,
    FSButton,
    FSIcon,
    FSMenu,
    FSCol
  },
  props: {
    // Le nom de la colonne.
    title: {
      type: String,
      required: true
    },
    // L'icône d'une colonne qui n'affiche qu'elle dans son en-tête.
    icon: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    sortable: {
      type: Boolean,
      required: false,
      default: false
    },
    sortOrder: {
      type: String as PropType<"asc" | "desc" | null>,
      required: false,
      default: null
    },
    // Les valeurs du filtre de la colonne ; `null` quand elle ne se filtre pas.
    options: {
      type: Array as PropType<TableFilterOption[] | null>,
      required: false,
      default: null
    },
    hideable: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: {
    "update:sortOrder": (order: "asc" | "desc" | null) => order === null || order === "asc" || order === "desc",
    "update:options": (options: TableFilterOption[]) => Array.isArray(options),
    "hide": () => true
  },
  setup(props, { emit }) {
    const { tableStyles } = useTableStyles();
    const { $tr } = useTranslationsProvider();
    const { getColors } = useColors();

    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    const expanded = ref(false);

    const isFiltered = computed((): boolean => props.options != null && props.options.some(option => option.checked));

    const isActive = computed((): boolean => props.sortOrder != null || isFiltered.value);

    // Sur fond gris quand le menu est ouvert, aux couleurs du fond sinon.
    const buttonColor = computed((): ColorBase => expanded.value ? lights.dark : ColorEnum.Background);

    const buttonClasses = computed((): string[] => expanded.value ? [] : ["fs-table-header-button"]);

    // Les points ou le chevron, gris clair (« White/Dark » de la maquette). Menu ouvert, sur le fond gris du bouton, ils
    // foncent (« Black/Light »).
    const markColor = computed((): ColorBase => expanded.value ? darks.soft : lights.dark);

    const orderChoices = computed((): TableMenuChoice[] => [
      { key: "asc", title: $tr("data-table.sort-asc", "From A to Z") },
      { key: "desc", title: $tr("data-table.sort-desc", "From Z to A") }
    ].map(choice => ({ ...choice, isActive: props.sortOrder === choice.key })));

    // Choisir le sens coché retire le tri.
    const onOrder = (key: string): void => {
      const order = key === "desc" ? "desc" : "asc";
      emit("update:sortOrder", order === props.sortOrder ? null : order);
    };

    const onHide = (): void => {
      expanded.value = false;
      emit("hide");
    };

    return {
      props,
      ColorEnum,
      tableStyles,
      expanded,
      isActive,
      buttonClasses,
      buttonColor,
      markColor,
      orderChoices,
      onOrder,
      onHide
    };
  }
});
</script>
