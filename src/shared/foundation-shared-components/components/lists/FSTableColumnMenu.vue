<template>
  <FSMenu
    scrollStrategy="reposition"
    :closeOnContentClick="false"
    v-model="expanded"
  >
    <template
      #activator="{ props: menuProps }"
    >
      <FSButton
        padding="2px 3px"
        variant="full"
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
          :size="20"
          :color="chevronColor"
        >
          mdi-chevron-down
        </FSIcon>
      </FSButton>
    </template>
    <!-- Le sens du tri, puis les valeurs du filtre. -->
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
    </FSTableFilterMenu>
    <FSCol
      v-else
      class="fs-table-menu"
      gap="8px"
      role="dialog"
      :aria-label="props.title"
      :style="tableStyles"
    >
      <FSTableMenuChoices
        :title="$tr('data-table.sort-order', 'Sort order')"
        :choices="orderChoices"
        @select="onOrder"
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
import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSBadge from "@dative-gpi/foundation-shared-components/components/FSBadge.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

// L'en-tête d'une colonne en icône seule : l'icône et un chevron gris, dans un bouton qui ouvre le menu de la colonne,
// avec le sens de son tri et les valeurs de son filtre. Menu ouvert, le bouton est sur fond gris. Quand la colonne est
// triée ou filtrée, un point bleu s'affiche au-dessus de l'icône (validé avec le designer le 18/12/2026).
export default defineComponent({
  name: "FSTableColumnMenu",
  components: {
    FSTableMenuChoices,
    FSTableFilterMenu,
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
    icon: {
      type: String,
      required: true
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
    }
  },
  emits: {
    "update:sortOrder": (order: "asc" | "desc" | null) => order === null || order === "asc" || order === "desc",
    "update:options": (options: TableFilterOption[]) => Array.isArray(options)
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

    // Le chevron, gris clair (« White/Dark » de la maquette). Menu ouvert, sur le fond gris du bouton, il fonce
    // (« Black/Light »).
    const chevronColor = computed((): ColorBase => expanded.value ? darks.soft : lights.dark);

    const orderChoices = computed((): TableMenuChoice[] => [
      { key: "asc", title: $tr("data-table.sort-asc", "From A to Z") },
      { key: "desc", title: $tr("data-table.sort-desc", "From Z to A") }
    ].map(choice => ({ ...choice, isActive: props.sortOrder === choice.key })));

    // Choisir le sens coché retire le tri.
    const onOrder = (key: string): void => {
      const order = key === "desc" ? "desc" : "asc";
      emit("update:sortOrder", order === props.sortOrder ? null : order);
    };

    return {
      props,
      ColorEnum,
      tableStyles,
      expanded,
      isActive,
      buttonColor,
      chevronColor,
      orderChoices,
      onOrder
    };
  }
});
</script>
