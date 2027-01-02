<template>
  <FSCol
    ref="root"
    class="fs-virtual-col"
    :height="props.height"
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
          v-for="(item, index) in renderedItems"
          :key="item.key"
          class="fs-virtual-col__item"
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

import { axisLayout, indexesInWindow, placeItems, sizeToVar, varToSize, type VirtualItemSize, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
import { provideEagerImages, useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";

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
    const root = ref<InstanceType<typeof FSCol> | null>(null);
    const {
      top, clientHeight, scrollTop, refresh, onScroll,
      viewportTop, viewportBottom
    } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    // Avec une hauteur, la liste défile seule : elle rend ce qui est dans sa propre boîte, où qu'elle soit à l'écran, avant
    // même sa première mesure. Dans un menu qui s'ouvre, animé et pas encore à sa place, elle s'affiche ainsi tout de
    // suite. Sa hauteur de mise en page, que le zoom de l'animation ne réduit pas. Sans hauteur, elle rend ce que la page
    // et ses parents laissent voir.
    const visibleWindow = computed(() => {
      if (props.height != null) {
        const boxHeight = clientHeight.value > 0 ? clientHeight.value : varToSize(props.height);
        return { absTop: top.value - props.bufferHeight, absBottom: top.value + boxHeight + props.bufferHeight };
      }
      const absTop = viewportTop.value - props.bufferHeight;
      const absBottom = viewportBottom.value + props.bufferHeight;
      return { absTop, absBottom };
    });

    const layout = computed(() => axisLayout(props.items, props.itemHeight, varToSize(props.gap), props.reactiveSize));

    // La fenêtre visible, ramenée au repère des items (y part du haut de la liste).
    const renderedRange = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value - scrollTop.value;
      return indexesInWindow(layout.value, absTop - offset, absBottom - offset);
    });

    // Le premier et le dernier item rendus : des nombres, qui ne changent qu'en passant d'un item à l'autre. Les items
    // rendus, et le rendu de la liste et de ses cellules, ne suivent qu'eux, et non chaque pixel de défilement.
    const renderedFirst = computed((): number => renderedRange.value.first);

    const renderedEnd = computed((): number => renderedRange.value.end);

    const renderedItems = computed(() => placeItems(props.items, props.itemKey, renderedFirst.value, renderedEnd.value, index => ({
      x: 0,
      y: layout.value.start(index),
      width: "100%",
      height: layout.value.size(index)
    })));

    const itemStyles = computed((): StyleValue[] => renderedItems.value.map(item => ({
      "--fs-virtual-col-item-top": sizeToVar(item.y),
      "--fs-virtual-col-item-height": sizeToVar(item.height)
    })));

    const containerStyle = computed((): StyleValue => ({
      "--fs-virtual-col-height": sizeToVar(layout.value.total)
    }));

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
      itemStyles,
      containerStyle,
      onScroll,
      refresh
    };
  }
});
</script>