<template>
  <FSCol
    ref="root"
    class="fs-virtual-col"
    :height="props.height"
    v-bind="$attrs"
    v-resize="refresh"
  >
    <FSFadeOut
      height="100%"
      @scroll="onScroll"
      :scrollOutside="props.scrollOutside"
    >
      <div 
        class="fs-virtual-col__container"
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
            top: sizeToVar(item.y),
            width: '100%',
            height: sizeToVar(item.height)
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

import { axisLayout, indexesInWindow, placeItems, sizeToVar, varToSize, type VirtualItemSize, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
import { useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";

import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
  
export default defineComponent({
  name: "FSVirtualCol",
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
    itemHeight: {
      type: [Number, Function] as PropType<VirtualItemSize>,
      required: true
    },
    // Avec `itemHeight` en fonction : relit la taille d'un item quand un champ qu'elle lit change sur place
    // (`item.large = true`). Par défaut, elle n'est relue que quand la liste change (ajout, retrait, remplacement).
    reactiveSize: {
      type: Boolean,
      required: false,
      default: false
    },
    itemKey: {
      type: [String, Function] as PropType<VirtualItemKey>,
      required: false,
      default: "id"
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
      default: 150
    },
    scrollOutside: {
      type: Boolean,
      default: true
    },
    scrollableParentSelectors: {
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    },
  },
  setup(props) {
    const root = ref<typeof FSCol | null>(null);
    // Utilisation du nouveau useElementPosition avec selectors pour parents scrollables
    const {
      top, scrollTop, refresh, onScroll,
      viewportTop, viewportBottom
    } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    const visibleWindow = computed(() => {
      const absTop = viewportTop.value - props.bufferHeight;
      const absBottom = viewportBottom.value + props.bufferHeight;
      return { absTop, absBottom };
    });

    const layout = computed(() => axisLayout(props.items, props.itemHeight, varToSize(props.gap), props.reactiveSize));

    // La fenêtre visible, ramenée au repère des items (y part du haut de la liste).
    const renderedItems = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value - scrollTop.value;
      const { first, end } = indexesInWindow(layout.value, absTop - offset, absBottom - offset);
      return placeItems(props.items, props.itemKey, first, end, index => ({
        x: 0,
        y: layout.value.start(index),
        width: "100%",
        height: layout.value.size(index)
      }));
    });

    const containerHeight = computed((): number => layout.value.total);

    const containerStyle = computed((): StyleValue => {
      return {
        "--fs-virtual-col-height": sizeToVar(containerHeight.value),
      }
    })

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      if (index < 0 || index >= layout.value.count) {
        return;
      }
      await scrollToBox({ x: 0, y: layout.value.start(index), width: "100%", height: layout.value.size(index), scrollMarginTop: 0 }, options);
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