<template>
  <FSRow
    ref="root"
    class="fs-virtual-row"
    :width="props.width || 'hug'"
    v-bind="$attrs"
    v-resize="refresh"
  >
    <FSFadeOut
      :hideHorizontalOverflow="false"
      :hideVerticalOverflow="true"
      :scrollOutside="props.scrollOutside"
      height="100%"
      width="100%"
      @scroll="onScroll"
    >
      <div 
        class="fs-virtual-row__container"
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
          :key="item.key"
          :style="{
            position: 'absolute',
            left: sizeToVar(item.x),
            height: '100%',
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
  </FSRow>
</template>
  
<script lang="ts">
import { computed, defineComponent, ref, type PropType, type StyleValue } from "vue";

import { itemsInWindow, rowLayout, sizeToVar, varToSize, type VirtualItemSize, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
import { useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
  
import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
  
export default defineComponent({
  name: "FSVirtualRow",
  components: {
    FSFadeOut,
    FSRow
  },
  props: {
    items: {
      // `any` : sans générique (defineComponent), le type des items du consommateur ne peut pas être exprimé ;
      // avec `object`, ses champs seraient inaccessibles dans les slots.
      type: Array as PropType<any[]>,
      required: true
    },
    itemWidth: {
      type: [Number, Function] as PropType<VirtualItemSize>,
      required: true
    },
    itemKey: {
      type: [String, Function] as PropType<VirtualItemKey>,
      required: false,
      default: "id"
    },
    gap: {
      type: Number,
      default: 0
    },
    width: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      default: null
    },
    bufferWidth: {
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
    const root = ref<typeof FSRow | null>(null);
    // Utilisation du nouveau useElementPosition avec selectors pour parents scrollables
    const {
      left, scrollLeft, refresh, onScroll,
      viewportLeft, viewportRight
    } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("horizontal");

    const visibleWindow = computed(() => {
      const absLeft = viewportLeft.value - props.bufferWidth;
      const absRight = viewportRight.value + props.bufferWidth;
      return { absLeft, absRight };
    });

    // calcul des positions X de chaque item
    const computedItems = computed(() => rowLayout(props.items, props.itemWidth, varToSize(props.gap), props.itemKey));

    // filtre ce qui est dans le buffer horizontal
    // La fenêtre visible, ramenée au repère des items (item.x part du début de la liste).
    const renderedItems = computed(() => {
      const { absLeft, absRight } = visibleWindow.value;
      const offset = left.value - scrollLeft.value;
      // La mise en page garde l'item brut : le slot reçoit celui de la liste, réactif si elle l'est, comme avant.
      return itemsInWindow(computedItems.value, item => item.x, item => item.width, absLeft - offset, absRight - offset)
        .map(item => ({ ...item, item: props.items[item.index] }));
    });

    // largeur totale du container
    const containerWidth = computed(() => {
      if (!computedItems.value.length) {
        return 0;
      }

      const last = computedItems.value[computedItems.value.length - 1];

      return last.x + last.width;
    });

    const containerStyle = computed((): StyleValue => {
      return {
        "--fs-virtual-row-width": sizeToVar(containerWidth.value),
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