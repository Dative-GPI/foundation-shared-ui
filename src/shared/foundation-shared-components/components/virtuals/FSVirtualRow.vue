<template>
  <FSRow
    ref="root"
    class="fs-virtual-row"
    :width="rootWidth"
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
          v-for="(item, index) in renderedItems"
          :key="item.key"
          class="fs-virtual-row__item"
          :style="itemStyles[index]"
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

import { axisLayout, indexesInWindow, placeItems, sizeToVar, varToSize, type VirtualItemSize, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
import { provideEagerImages, useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
  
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
    // Avec `itemWidth` en fonction : relit la taille d'un item quand un champ qu'elle lit change sur place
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
    width: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    },
    bufferWidth: {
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
    // Les lignes rendues d'avance, hors de l'écran, chargent leurs images tout de suite.
    provideEagerImages();
    const root = ref<InstanceType<typeof FSRow> | null>(null);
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

    const layout = computed(() => axisLayout(props.items, props.itemWidth, varToSize(props.gap), props.reactiveSize));

    // La fenêtre visible, ramenée au repère des items (x part du début de la liste).
    const renderedRange = computed(() => {
      const { absLeft, absRight } = visibleWindow.value;
      const offset = left.value - scrollLeft.value;
      return indexesInWindow(layout.value, absLeft - offset, absRight - offset);
    });

    // Le premier et le dernier item rendus : des nombres, qui ne changent qu'en passant d'un item à l'autre. Les items
    // rendus, et le rendu de la liste et de ses cellules, ne suivent qu'eux, et non chaque pixel de défilement.
    const renderedFirst = computed((): number => renderedRange.value.first);

    const renderedEnd = computed((): number => renderedRange.value.end);

    const renderedItems = computed(() => placeItems(props.items, props.itemKey, renderedFirst.value, renderedEnd.value, index => ({
      x: layout.value.start(index),
      y: 0,
      width: layout.value.size(index),
      height: "100%"
    })));

    // Sans largeur, la liste prend celle de son contenu.
    const rootWidth = computed(() => props.width || "hug");

    const itemStyles = computed((): StyleValue[] => renderedItems.value.map(item => ({
      "--fs-virtual-row-item-left": sizeToVar(item.x),
      "--fs-virtual-row-item-width": sizeToVar(item.width)
    })));

    const containerStyle = computed((): StyleValue => ({
      "--fs-virtual-row-width": sizeToVar(layout.value.total)
    }));

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      if (index < 0 || index >= layout.value.count) {
        return;
      }
      await scrollToBox({ x: layout.value.start(index), y: 0, width: layout.value.size(index), height: "100%", scrollMarginTop: 0 }, options);
    };

    return {
      props,
      anchor,
      anchorBox,
      anchorStyle,
      scrollToIndex,
      root,
      rootWidth,
      renderedItems,
      itemStyles,
      containerStyle,
      onScroll,
      refresh
    };
  }
});
</script>