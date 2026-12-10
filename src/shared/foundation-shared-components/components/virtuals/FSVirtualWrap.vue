<template>
  <FSCol
    ref="root"
    class="fs-virtual-wrap"
    :height="props.height"
    v-bind="$attrs"
    v-resize="refresh"
  >
    <FSFadeOut
      ref="rootContainer"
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
          v-for="item in renderedItems"
          class="fs-virtual-wrap__item"
          :key="item.key"
          :style="{
            position: 'absolute',
            left: sizeToVar(item.x),
            top: sizeToVar(item.y),
            height: sizeToVar(props.itemHeight),
            width: sizeToVar(item.width)
          }"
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

import { itemsInWindow, sizeToVar, varToSize, wrapLayout, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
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
      default: 0
    },
    height: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      default: null
    },
    bufferHeight: {
      type: Number,
      default: 50
    },
    scrollOutside: {
      type: Boolean,
      default: true
    },
    scrollableParentSelectors: {
      type: Array as PropType<string[]>,
      default: () => []
    },
  },
  setup(props) {
    const root = ref<typeof FSCol | null>(null);
    // Utilisation du nouveau useElementPosition avec selectors pour parents scrollables
    const {
      top, width, scrollTop, refresh, onScroll, viewportTop, viewportBottom
    } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    // calcul des positions de chaque item
    const computedItems = computed(() => wrapLayout(props.items, width.value, props.itemWidth, props.itemHeight, varToSize(props.gap), props.itemKey));

    // Virtualisation verticale robuste
    const visibleWindow = computed(() => {
      const absTop = viewportTop.value - props.bufferHeight;
      const absBottom = viewportBottom.value + props.bufferHeight;
      return { absTop, absBottom };
    });

    // La fenêtre visible, ramenée au repère des items (item.y part du haut de la liste).
    const renderedItems = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value - scrollTop.value;
      // La mise en page garde l'item brut : le slot reçoit celui de la liste, réactif si elle l'est, comme avant.
      return itemsInWindow(computedItems.value, item => item.y, item => item.height, absTop - offset, absBottom - offset)
        .map(item => ({ ...item, item: props.items[item.index] }));
    });

    const containerHeight = computed(() => {
      if(!computedItems.value.length) {
        return 0
      }

      const lastItem = computedItems.value[computedItems.value.length - 1];

      return lastItem.y + lastItem.height;
    });

    const containerStyle = computed((): StyleValue => {
      return {
        "--fs-virtual-wrap-height": sizeToVar(containerHeight.value),
      }
    });

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      const item = computedItems.value[index];
      if (!item) {
        return;
      }
      await scrollToBox({ x: item.x, y: item.y, width: item.width, height: item.height, scrollMarginTop: 0 }, options);
    };

    return {
      props,
      anchor,
      anchorBox,
      anchorStyle,
      scrollToIndex,
      root,
      renderedItems,
      containerStyle,
      sizeToVar,
      onScroll,
      refresh
    };
  }
});
</script>