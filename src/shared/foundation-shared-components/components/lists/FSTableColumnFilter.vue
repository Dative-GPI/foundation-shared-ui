<template>
  <FSMenu
    scrollStrategy="reposition"
    :closeOnContentClick="false"
    v-model="expanded"
  >
    <template
      #activator="{ props: activatorProps }"
    >
      <!-- Une colonne en icône seule n'a la place que de l'entonnoir : gris au repos, bleu quand il filtre. -->
      <FSButton
        v-if="props.variant === 'icon'"
        class="fs-table-header-control"
        variant="icon"
        icon="mdi-filter-outline"
        :iconSize="12"
        :color="iconColor"
        :aria-label="$tr('data-table.filter-column', 'Filter {0}', props.title)"
        v-bind="activatorProps"
      />
      <FSButton
        v-else
        padding="2px 3px"
        :variant="buttonVariant"
        :color="buttonColor"
        :aria-label="$tr('data-table.filter-column', 'Filter {0}', props.title)"
        v-bind="activatorProps"
      >
        <template
          #prepend
        >
          <FSIcon
            :size="iconSize"
            :color="iconColor"
          >
            mdi-filter-outline
          </FSIcon>
        </template>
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
      :title="props.title"
      :options="props.options"
      @update:options="$emit('update:options', $event)"
    >
      <template
        #option="optionProps"
      >
        <slot
          name="option"
          v-bind="optionProps"
        />
      </template>
    </FSTableFilterMenu>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { ColorEnum, type ColorBase } from "@dative-gpi/foundation-shared-components/models";
import { useColors, type TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSTableFilterMenu from "@dative-gpi/foundation-shared-components/components/lists/FSTableFilterMenu.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";

// L'entonnoir d'une colonne de table (maquette « Table header ») : gris sur le fond de l'en-tête, sur fond gris quand son
// menu est ouvert, en bleu avec le nombre de valeurs cochées quand il filtre. En variante `icon`, pour une colonne en icône
// seule, l'entonnoir seul : gris au repos, bleu quand il filtre (maquette « Étape 1 · Repos »).
export default defineComponent({
  name: "FSTableColumnFilter",
  components: {
    FSTableFilterMenu,
    FSButton,
    FSChip,
    FSIcon,
    FSMenu
  },
  props: {
    title: {
      type: String,
      required: true
    },
    options: {
      type: Array as PropType<TableFilterOption[]>,
      required: true
    },
    variant: {
      type: String as PropType<"button" | "icon">,
      required: false,
      default: "button"
    }
  },
  emits: {
    "update:options": (options: TableFilterOption[]) => Array.isArray(options)
  },
  setup(props) {
    const { getColors } = useColors();

    const lights = getColors(ColorEnum.Light);
    const darks = getColors(ColorEnum.Dark);

    // La taille de l'icône que FSButton donne à son `prependIcon`.
    const iconSize = ["24px", "20px"];

    const expanded = ref(false);

    const checkedCount = computed((): number => props.options.filter(option => option.checked).length);

    const checkedCountLabel = computed((): string => checkedCount.value.toString());

    // Le bouton garde son cadre dans tous les états, aux couleurs du fond quand il est fermé : il ne change pas de taille.
    const buttonVariant = computed((): "standard" | "full" => checkedCount.value > 0 ? "standard" : "full");

    const buttonColor = computed((): ColorBase => {
      if (checkedCount.value > 0) {
        return ColorEnum.Primary;
      }
      return expanded.value ? lights.dark : ColorEnum.Background;
    });

    // Gris au repos (« Black/Light » de la maquette), bleu quand des valeurs sont cochées.
    const iconColor = computed((): ColorBase => checkedCount.value > 0 ? ColorEnum.Primary : darks.soft);

    return {
      props,
      ColorEnum,
      iconSize,
      iconColor,
      expanded,
      checkedCount,
      checkedCountLabel,
      buttonVariant,
      buttonColor
    };
  }
});
</script>
