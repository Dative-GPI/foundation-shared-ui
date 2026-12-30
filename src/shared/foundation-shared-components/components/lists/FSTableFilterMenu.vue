<template>
  <FSCol
    class="fs-table-menu"
    gap="16px"
    role="dialog"
    :aria-label="props.title"
    :style="tableStyles"
  >
    <!-- Ce qui précède le filtre dans un menu qui fait plus que filtrer : le sens du tri d'une colonne en icône. -->
    <slot
      name="before"
    />
    <FSRow
      class="fs-table-menu__title"
      :wrap="false"
    >
      <slot
        name="title"
      >
        <FSText
          font="text-button"
          variant="dark"
        >
          {{ props.title }}
        </FSText>
      </slot>
      <!-- Un lien de la maquette, qui agit sans naviguer : sans `to` ni `href`, FSLink rend un bouton. -->
      <FSLink
        v-if="hasChecked"
        class="fs-table-menu__action"
        font="text-overline"
        variant="base"
        @click="onClear"
      >
        {{ $tr("data-table.clear-filters", "Clear filters") }}
      </FSLink>
      <FSLink
        v-else
        class="fs-table-menu__action"
        font="text-overline"
        variant="base"
        @click="onCheckAll"
      >
        {{ $tr("data-table.check-all", "Select all") }}
      </FSLink>
    </FSRow>
    <FSSearchField
      :hideHeader="true"
      :placeholder="$tr('ui.common.search', 'Search…')"
      v-model="search"
    />
    <!--
      Seules les valeurs visibles sont rendues (une colonne peut en proposer des centaines) : chacune a la même hauteur.
      Toute la ligne coche la valeur : la case n'est qu'une image de son état, que la ligne annonce elle-même.
    -->
    <FSVirtualCol
      class="fs-table-menu__options"
      itemKey="key"
      :items="foundOptions"
      :itemHeight="OPTION_HEIGHT"
      :gap="OPTION_GAP"
      :height="optionsHeight"
      :scrollOutside="false"
    >
      <template
        #item="{ item: option }"
      >
        <FSCard
          role="menuitemcheckbox"
          padding="6px 16px 6px 6px"
          width="100%"
          :height="OPTION_HEIGHT"
          :color="ColorEnum.Light"
          :border="false"
          :aria-checked="option.checked"
          @click="onToggle(option.value)"
        >
          <FSRow
            align="center-left"
            gap="16px"
            :wrap="false"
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
              <FSText
                font="text-overline"
                variant="dark"
              >
                {{ option.text }}
              </FSText>
            </slot>
          </FSRow>
        </FSCard>
      </template>
    </FSVirtualCol>
    <!-- Ce qui le suit : masquer la colonne. -->
    <slot
      name="after"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useTableStyles, type TableFilterOption } from "@dative-gpi/foundation-shared-components/composables";

import FSVirtualCol from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualCol.vue";
import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSLink from "@dative-gpi/foundation-shared-components/components/FSLink.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

// Une valeur fait 36 px de haut, à 8 px de la suivante ; la liste en montre 320 px au plus, et défile au-delà.
const OPTION_HEIGHT = 36;
const OPTION_GAP = 8;
const OPTIONS_MAX_HEIGHT = 320;

// Le menu du filtre d'une colonne (maquette « Filter menu (table) ») : cocher une valeur n'affiche que les lignes des
// valeurs cochées ; rien de coché, tout est affiché (D38). Le lien du titre coche tout, ou efface ce qui l'est.
export default defineComponent({
  name: "FSTableFilterMenu",
  components: {
    FSVirtualCol,
    FSSearchField,
    FSCheckbox,
    FSCard,
    FSLink,
    FSText,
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

    // La liste a la hauteur de ses valeurs, jusqu'à 320 px.
    const optionsHeight = computed((): number => Math.min(OPTIONS_MAX_HEIGHT, Math.max(0, foundOptions.value.length * (OPTION_HEIGHT + OPTION_GAP) - OPTION_GAP)));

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
      OPTION_HEIGHT,
      OPTION_GAP,
      foundOptions,
      optionsHeight,
      onToggle,
      onCheckAll,
      onClear
    };
  }
});
</script>
