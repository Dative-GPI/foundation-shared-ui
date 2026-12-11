<template>
  <FSVirtualWrap
    v-if="props.implementation === 'fs-virtual'"
    :items="props.items"
    :itemWidth="TILE_WIDTH"
    :itemHeight="TILE_HEIGHT"
    :gap="TILE_GAP"
    :height="CONTAINER_HEIGHT"
  >
    <template
      #item="{ item }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="TILE_HEIGHT"
      />
    </template>
  </FSVirtualWrap>
  <RecycleScroller
    v-else-if="props.implementation === 'vue-virtual-scroller'"
    :items="props.items"
    :itemSize="TILE_HEIGHT + TILE_GAP"
    :gridItems="columnsCount"
    :itemSecondarySize="TILE_WIDTH + TILE_GAP"
    keyField="id"
    :style="containerStyle"
  >
    <template
      #default="{ item }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="TILE_HEIGHT"
        :style="tileStyle"
      />
    </template>
  </RecycleScroller>
  <!-- virtua et TanStack n'ont pas de mise en page en tuiles : on virtualise des lignes de tuiles, comme leurs exemples. -->
  <VirtuaList
    v-else-if="props.implementation === 'virtua'"
    :data="tileRows"
    :itemSize="TILE_HEIGHT + TILE_GAP"
    :style="containerStyle"
  >
    <template
      #default="{ item: tileRow }"
    >
      <div
        :style="tileRowStyle"
      >
        <BenchmarkRow
          v-for="item in tileRow.items"
          :key="item.id"
          :label="item.label"
          :height="TILE_HEIGHT"
          :style="tileStyle"
        />
      </div>
    </template>
  </VirtuaList>
  <div
    v-else-if="props.implementation === 'v-for'"
    :style="{ ...containerStyle, ...wrapStyle }"
  >
    <BenchmarkRow
      v-for="item in props.items"
      :key="item.id"
      :label="item.label"
      :height="TILE_HEIGHT"
      :style="tileStyle"
    />
  </div>
  <div
    v-else
    data-benchmark-unsupported
  >
    Not supported
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";
import { VList } from "virtua/vue";
import { RecycleScroller } from "vue-virtual-scroller";

import FSVirtualWrap from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualWrap.vue";

import { CONTAINER_HEIGHT, TILE_HEIGHT, TILE_WIDTH, type BenchmarkImplementation, type BenchmarkItem } from "./benchmarkData";
import BenchmarkRow from "./BenchmarkRow.vue";

const TILE_GAP = 8;

export default defineComponent({
  name: "BenchmarkWrap",
  components: {
    RecycleScroller,
    FSVirtualWrap,
    BenchmarkRow,
    VirtuaList: VList
  },
  props: {
    implementation: {
      type: String as PropType<BenchmarkImplementation>,
      required: true
    },
    items: {
      type: Array as PropType<BenchmarkItem[]>,
      required: true
    }
  },
  setup(props) {
    // Les bibliothèques sans calcul de colonnes reçoivent le même nombre que FSVirtualWrap trouve dans la largeur de la page.
    const columnsCount = Math.max(1, Math.floor((document.documentElement.clientWidth - 32 + TILE_GAP) / (TILE_WIDTH + TILE_GAP)));

    const tileRows = computed(() => Array.from({ length: Math.ceil(props.items.length / columnsCount) }, (_, row) => ({
      id: row.toString(),
      items: props.items.slice(row * columnsCount, (row + 1) * columnsCount)
    })));

    const containerStyle = { height: `${CONTAINER_HEIGHT}px`, overflowY: "auto" as const };
    const wrapStyle = { display: "flex", flexWrap: "wrap" as const, gap: `${TILE_GAP}px`, alignContent: "flex-start" };
    const tileRowStyle = { display: "flex", gap: `${TILE_GAP}px`, height: `${TILE_HEIGHT + TILE_GAP}px` };
    const tileStyle = { width: `${TILE_WIDTH}px`, flex: "none" };

    return {
      CONTAINER_HEIGHT,
      TILE_HEIGHT,
      TILE_WIDTH,
      TILE_GAP,
      props,
      columnsCount,
      tileRows,
      containerStyle,
      wrapStyle,
      tileRowStyle,
      tileStyle
    };
  }
});
</script>
