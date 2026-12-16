<template>
  <!-- Exemple « Dynamic » / « Window » de la documentation de TanStack Virtual, avec des tailles connues. -->
  <div
    ref="parent"
    :style="containerStyle"
  >
    <div
      :style="contentStyle"
    >
      <div
        v-for="row in rows"
        :key="row.key.toString()"
        :style="row.style"
      >
        <BenchmarkRow
          :label="row.item.label"
          :height="row.size"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, ref, type PropType } from "vue";
import { useVirtualizer, useWindowVirtualizer } from "@tanstack/vue-virtual";

import { CONTAINER_HEIGHT, type BenchmarkItem } from "./benchmarkData";
import BenchmarkRow from "./BenchmarkRow.vue";

export default defineComponent({
  name: "BenchmarkTanstackList",
  components: {
    BenchmarkRow
  },
  props: {
    items: {
      type: Array as PropType<BenchmarkItem[]>,
      required: true
    },
    itemSize: {
      type: Function as PropType<(item: BenchmarkItem) => number>,
      required: true
    },
    pageMode: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  setup(props) {
    const parent = ref<HTMLElement | null>(null);
    const scrollMargin = ref(0);

    const common = {
      estimateSize: (index: number) => props.itemSize(props.items[index]),
      getItemKey: (index: number) => props.items[index].id,
      overscan: 5
    };

    // Le composable est choisi une fois : le mode ne change pas pendant une mesure.
    const virtualizer = props.pageMode
      ? useWindowVirtualizer(computed(() => ({ ...common, count: props.items.length, scrollMargin: scrollMargin.value })))
      : useVirtualizer(computed(() => ({ ...common, count: props.items.length, getScrollElement: () => parent.value })));

    const containerStyle = computed(() => props.pageMode ? {} : { height: `${CONTAINER_HEIGHT}px`, overflowY: "auto" as const });

    const contentStyle = computed(() => ({ height: `${virtualizer.value.getTotalSize()}px`, width: "100%", position: "relative" as const }));

    const rows = computed(() => virtualizer.value.getVirtualItems().map(row => ({
      key: row.key,
      item: props.items[row.index],
      size: row.size,
      style: {
        position: "absolute" as const,
        top: "0",
        left: "0",
        width: "100%",
        height: `${row.size}px`,
        transform: `translateY(${row.start - virtualizer.value.options.scrollMargin}px)`
      }
    })));

    onMounted(() => {
      if (props.pageMode && parent.value) {
        scrollMargin.value = parent.value.getBoundingClientRect().top + window.scrollY;
      }
    });

    return {
      parent,
      containerStyle,
      contentStyle,
      rows
    };
  }
});
</script>
