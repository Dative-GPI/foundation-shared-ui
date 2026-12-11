<template>
  <FSCol
    ref="root"
    class="fs-virtual-wrap"
    :height="props.height"
    v-resize="refresh"
  >
    <FSFadeOut
      height="100%"
      width="100%"
      @scroll="onScroll"
      :scrollOutside="props.scrollOutside"
    >
      <div
        class="fs-virtual-wrap__container"
        :style="containerStyle"
      >
        <div
          v-if="anchorBox"
          ref="anchor"
          class="fs-virtual-anchor"
          :style="anchorStyle"
        />
        <div
          v-for="(item, index) in renderedItems"
          :key="item.key"
          class="fs-virtual-wrap__item"
          :style="itemStyles[index]"
        >
          <slot
            name="item"
            v-bind="item"
          />
        </div>
      </div>
    </FSFadeOut>
  </FSCol>
</template>
  
<script lang="ts">
import { computed, defineComponent, ref, type PropType, type StyleValue } from "vue";

import { indexesInWindow, placeItems, sizeToVar, varToSize, wrapLayout, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
import { useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";

import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
  
export default defineComponent({
  name: "FSVirtualWrap",
  components: {
    FSFadeOut,
    FSCol
  },
  props: {
    items: {
      // `any` : sans générique (defineComponent), le type des items du consommateur ne peut pas être exprimé ;
      // avec `object`, ses champs seraient inaccessibles dans les slots.
      type: Array as PropType<any[]>,
      required: true
    },
    itemKey: {
      type: [String, Function] as PropType<VirtualItemKey>,
      required: false,
      default: "id"
    },
    itemWidth: {
      type: Number,
      required: false,
      default: 150
    },
    itemHeight: {
      type: Number,
      required: false,
      default: 50
    },
    gap: {
      type: Number,
      required: false,
      default: 0
    },
    height: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    },
    bufferHeight: {
      type: Number,
      required: false,
      default: 50
    },
    scrollOutside: {
      type: Boolean,
      required: false,
      default: true
    },
    scrollableParentSelectors: {
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    }
  },
  setup(props) {
    const root = ref<InstanceType<typeof FSCol> | null>(null);
    const {
      top, width, scrollTop, refresh, onScroll, viewportTop, viewportBottom
    } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    const layout = computed(() => wrapLayout(props.items, width.value, props.itemWidth, props.itemHeight, varToSize(props.gap)));

    const visibleWindow = computed(() => {
      const absTop = viewportTop.value - props.bufferHeight;
      const absBottom = viewportBottom.value + props.bufferHeight;
      return { absTop, absBottom };
    });

    // Les rangées visibles, dans la fenêtre ramenée au repère des tuiles (y part du haut de la liste).
    const renderedItems = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value - scrollTop.value;
      const { perRow, rows, place } = layout.value;
      const { first, end } = indexesInWindow(rows, absTop - offset, absBottom - offset);
      return placeItems(props.items, props.itemKey, first * perRow, Math.min(props.items.length, end * perRow), place);
    });

    const itemStyles = computed((): StyleValue[] => renderedItems.value.map(item => ({
      "--fs-virtual-wrap-item-left": sizeToVar(item.x),
      "--fs-virtual-wrap-item-top": sizeToVar(item.y),
      "--fs-virtual-wrap-item-width": sizeToVar(item.width)
    })));

    const containerStyle = computed((): StyleValue => ({
      "--fs-virtual-wrap-height": sizeToVar(layout.value.rows.total),
      "--fs-virtual-wrap-item-height": sizeToVar(props.itemHeight)
    }));

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      if (index < 0 || index >= props.items.length || layout.value.perRow === 0) {
        return;
      }
      await scrollToBox({ ...layout.value.place(index), scrollMarginTop: 0 }, options);
    };

    return {
      props,
      anchor,
      anchorBox,
      anchorStyle,
      scrollToIndex,
      root,
      renderedItems,
      itemStyles,
      containerStyle,
      onScroll,
      refresh
    };
  }
});
</script>