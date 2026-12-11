<template>
  <FSVirtualCol
    v-if="props.implementation === 'fs-virtual'"
    :items="props.items"
    :itemHeight="props.variable ? itemSize : ROW_HEIGHT"
    :gap="0"
    :height="props.pageMode ? null : CONTAINER_HEIGHT"
  >
    <template
      #item="{ item, height }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="height"
      />
    </template>
  </FSVirtualCol>
  <VirtuaWindowVirtualizer
    v-else-if="props.implementation === 'virtua' && props.pageMode"
    :data="props.items"
    :itemSize="ROW_HEIGHT"
  >
    <template
      #default="{ item }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="itemSize(item)"
      />
    </template>
  </VirtuaWindowVirtualizer>
  <VirtuaList
    v-else-if="props.implementation === 'virtua'"
    :data="props.items"
    :itemSize="ROW_HEIGHT"
    :style="containerStyle"
  >
    <template
      #default="{ item }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="itemSize(item)"
      />
    </template>
  </VirtuaList>
  <BenchmarkTanstackList
    v-else-if="props.implementation === 'tanstack'"
    :items="props.items"
    :itemSize="itemSize"
    :pageMode="props.pageMode"
  />
  <RecycleScroller
    v-else-if="props.implementation === 'vue-virtual-scroller'"
    :items="props.items"
    :itemSize="props.variable ? itemSize : ROW_HEIGHT"
    keyField="id"
    :pageMode="props.pageMode"
    :style="containerStyle"
  >
    <template
      #default="{ item }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="itemSize(item)"
      />
    </template>
  </RecycleScroller>
  <v-virtual-scroll
    v-else-if="props.implementation === 'vuetify' && !props.pageMode"
    :items="props.items"
    :itemHeight="ROW_HEIGHT"
    :height="CONTAINER_HEIGHT"
  >
    <template
      #default="{ item }"
    >
      <BenchmarkRow
        :label="item.label"
        :height="itemSize(item)"
      />
    </template>
  </v-virtual-scroll>
  <div
    v-else-if="props.implementation === 'v-for'"
    :style="containerStyle"
  >
    <BenchmarkRow
      v-for="item in props.items"
      :key="item.id"
      :label="item.label"
      :height="itemSize(item)"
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
import { VList, WindowVirtualizer } from "virtua/vue";
import { RecycleScroller } from "vue-virtual-scroller";

import FSVirtualCol from "@dative-gpi/foundation-shared-components/components/virtuals/FSVirtualCol.vue";

import { CONTAINER_HEIGHT, ROW_HEIGHT, fixedHeight, variableHeight, type BenchmarkImplementation, type BenchmarkItem } from "./benchmarkData";
import BenchmarkTanstackList from "./BenchmarkTanstackList.vue";
import BenchmarkRow from "./BenchmarkRow.vue";

export default defineComponent({
  name: "BenchmarkList",
  components: {
    BenchmarkTanstackList,
    VirtuaWindowVirtualizer: WindowVirtualizer,
    RecycleScroller,
    BenchmarkRow,
    FSVirtualCol,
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
    },
    pageMode: {
      type: Boolean,
      required: false,
      default: false
    },
    variable: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  setup(props) {
    const itemSize = computed(() => props.variable ? variableHeight : fixedHeight);

    // Dans un conteneur : une hauteur fixe et son propre défilement. Dans la page : la page défile.
    const containerStyle = computed(() => props.pageMode ? {} : { height: `${CONTAINER_HEIGHT}px`, overflowY: "auto" as const });

    return {
      CONTAINER_HEIGHT,
      ROW_HEIGHT,
      props,
      itemSize,
      containerStyle
    };
  }
});
</script>
