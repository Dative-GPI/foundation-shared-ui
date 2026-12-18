<template>
  <FSCol
    class="fs-table-menu"
    gap="16px"
    role="dialog"
    :aria-label="props.title"
    :style="tableStyles"
  >
    <FSRow
      class="fs-table-menu__title"
      :wrap="false"
    >
      <slot
        name="title"
      >
        <span
          class="text-button"
        >
          {{ props.title }}
        </span>
      </slot>
      <button
        v-if="hasChecked"
        type="button"
        class="fs-table-menu__link text-overline"
        @click="onClear"
      >
        {{ $tr("data-table.clear-filters", "Clear filters") }}
      </button>
      <button
        v-else
        type="button"
        class="fs-table-menu__link text-overline"
        @click="onCheckAll"
      >
        {{ $tr("data-table.check-all", "Select all") }}
      </button>
    </FSRow>
    <FSSearchField
      :hideHeader="true"
      :placeholder="$tr('ui.common.search', 'Search…')"
      v-model="search"
    />
    <FSCol
      class="fs-table-menu__options"
      gap="8px"
    >
      <!-- Toute la ligne coche la valeur : la case n'est qu'une image de son état, que la ligne annonce elle-même. -->
      <button
        v-for="option in foundOptions"
        :key="option.key"
        type="button"
        role="menuitemcheckbox"
        class="fs-table-menu__option"
        :aria-checked="option.checked"
        @click="onToggle(option.value)"
      >
        <FSCheckbox
          class="fs-table-menu__checkbox"
          aria-hidden="true"
          :color="ColorEnum.Dark"
          :modelValue="option.checked"
        />
        <slot
          name="option"
          v-bind="{ filter: option.filter }"
        >
          <span
            class="text-overline"
          >
            {{ option.text }}
          </span>
        </slot>
      </button>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useTableStyles, type TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

// Le menu du filtre d'une colonne (maquette « Filter menu (table) ») : cocher une valeur n'affiche que les lignes des
// valeurs cochées ; rien de coché, tout est affiché (D38). Le lien du titre coche tout, ou efface ce qui l'est.
export default defineComponent({
  name: "FSTableFilterMenu",
  components: {
    FSSearchField,
    FSCheckbox,
    FSCol,
    FSRow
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
  // `update:options` : les valeurs, l'une cochée ou décochée, ou toutes.
  emits: {
    "update:options": (options: TableFilterOption[]) => Array.isArray(options)
  },
  setup(props, { emit }) {
    const { tableStyles } = useTableStyles();

    const search = ref<string | null>(null);

    const hasChecked = computed((): boolean => props.options.some(option => option.checked));

    // Les valeurs que trouve la recherche, sans tenir compte de la casse. Leur clé est leur place : deux valeurs peuvent
    // avoir le même libellé.
    const foundOptions = computed(() => {
      const term = search.value?.toLowerCase() ?? null;
      return props.options
        .map((option, index) => ({ ...option, key: index, filter: option }))
        .filter(option => term == null || option.text.toLowerCase().includes(term));
    });

    const onToggle = (value: unknown): void => {
      emit("update:options", props.options.map(option => option.value === value ? { ...option, checked: !option.checked } : option));
    };

    const onCheckAll = (): void => {
      emit("update:options", props.options.map(option => ({ ...option, checked: true })));
    };

    const onClear = (): void => {
      emit("update:options", props.options.map(option => ({ ...option, checked: false })));
    };

    return {
      props,
      ColorEnum,
      tableStyles,
      search,
      hasChecked,
      foundOptions,
      onToggle,
      onCheckAll,
      onClear
    };
  }
});
</script>
