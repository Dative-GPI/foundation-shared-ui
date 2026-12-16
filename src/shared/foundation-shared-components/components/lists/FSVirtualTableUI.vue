<template>
  <FSCol>
    <FSVirtualGrid
      ref="grid"
      :items="props.items"
      :columns="columns"
      :rowHeight="props.rowHeight"
      :height="props.height"
      :aria-busy="props.loading"
      @update:range="$emit('update:range', $event)"
    >
      <template
        v-for="column in columns"
        #[column.cellSlot]="{ item }"
      >
        <slot
          :name="column.itemSlot"
          v-bind="{ item }"
        >
          <FSText>
            {{ item[column.value] }}
          </FSText>
        </slot>
      </template>
      <!-- La ligne dit déjà qu'elle attend (`aria-busy`) : sans `aria-hidden`, chaque chargement serait une alerte. -->
      <template
        #placeholder
      >
        <FSLoader
          aria-hidden="true"
          width="100%"
          :height="props.rowHeight"
        />
      </template>
    </FSVirtualGrid>
    <FSLoader
      v-if="showLoader"
      width="100%"
      :height="props.rowHeight"
    />
    <FSText
      v-if="showNoData"
    >
      {{ $tr("ui.common.no-data", "No data") }}
    </FSText>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import { useTableColumns, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";

import FSVirtualGrid from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualGrid.vue";
import FSLoader from "@dative-gpi/foundation-shared-components/components/FSLoader.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

// La table affiche les lignes qu'elle reçoit et lève des événements. La liste qui l'utilise agit : elle charge les
// lignes, d'un coup (`useClientTable`) ou par blocs (`useServerTable`). La table ne sait pas lequel.
export default defineComponent({
  name: "FSVirtualTableUI",
  components: {
    FSVirtualGrid,
    FSLoader,
    FSText,
    FSCol
  },
  props: {
    headers: {
      type: Array as PropType<FSDataTableColumn[]>,
      required: true
    },
    items: {
      // Une entrée par ligne de la liste, `null` pour une ligne pas encore reçue.
      // `any` : sans générique (defineComponent), le type des lignes du consommateur ne peut pas être exprimé ;
      // avec `object`, leurs champs seraient inaccessibles dans les slots.
      type: Array as PropType<any[]>,
      required: true
    },
    loading: {
      type: Boolean,
      required: false,
      default: false
    },
    rowHeight: {
      type: Number,
      required: false,
      default: 40
    },
    height: {
      // Sans hauteur, la table défile avec la page ou le FSFadeOut parent.
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    }
  },
  // `update:range` : les lignes affichées (`VirtualRange`), à chaque fois qu'elles changent.
  emits: ["update:range"],
  setup(props) {
    const { columns } = useTableColumns(() => props.headers);

    const grid = ref<InstanceType<typeof FSVirtualGrid> | null>(null);

    const showLoader = computed((): boolean => props.loading && props.items.length === 0);

    // Jamais avant la réponse : une liste qui se charge n'est pas encore une liste vide.
    const showNoData = computed((): boolean => !props.loading && props.items.length === 0);

    // Amène la ligne `index` dans la zone visible, même si elle n'est pas rendue.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      await grid.value?.scrollToIndex(index, options);
    };

    return {
      props,
      grid,
      columns,
      showLoader,
      showNoData,
      scrollToIndex
    };
  }
});
</script>
