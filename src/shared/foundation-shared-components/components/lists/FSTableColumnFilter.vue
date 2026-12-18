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
        :aria-label="$tr('data-table.filter-column', 'Filter {0}', props.title)"
        v-bind="activatorProps"
      >
        <FSIcon>
          mdi-filter-outline
        </FSIcon>
        <span
          v-if="checkedCount > 0"
          class="fs-virtual-table__count text-overline"
        >
          {{ checkedCount }}
        </span>
      </button>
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
import { computed, defineComponent, ref, watch, type PropType } from "vue";

import type { TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSTableFilterMenu from "@dative-gpi/foundation-shared-components/components/lists/FSTableFilterMenu.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";

// L'entonnoir d'une colonne de table (maquette « Table header ») : sur fond gris quand son menu est ouvert, en bleu avec
// le nombre de valeurs cochées quand il filtre.
export default defineComponent({
  name: "FSTableColumnFilter",
  components: {
    FSTableFilterMenu,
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
    }
  },
  // `update:expanded` : le menu s'ouvre ou se ferme.
  emits: {
    "update:options": (options: TableFilterOption[]) => Array.isArray(options),
    "update:expanded": (expanded: boolean) => typeof expanded === "boolean"
  },
  setup(props, { emit }) {
    const expanded = ref(false);

    const checkedCount = computed((): number => props.options.filter(option => option.checked).length);

    const classes = computed((): string[] => {
      const classNames = ["fs-virtual-table__button", "fs-virtual-table__button--icon"];
      if (checkedCount.value > 0) {
        classNames.push("fs-virtual-table__button--active");
      }
      else if (expanded.value) {
        classNames.push("fs-virtual-table__button--open");
      }
      return classNames;
    });

    watch(expanded, (isExpanded) => {
      emit("update:expanded", isExpanded);
    });

    return {
      props,
      expanded,
      checkedCount,
      classes
    };
  }
});
</script>
