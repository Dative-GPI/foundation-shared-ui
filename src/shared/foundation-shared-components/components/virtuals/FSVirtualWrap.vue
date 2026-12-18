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
          @click="onClickItem(item.item, $event)"
          @auxclick="onAuxclickItem(item.item, $event)"
        >
          <slot
            v-if="item.item != null"
            name="item"
            v-bind="item"
          />
          <slot
            v-else
            name="placeholder"
            v-bind="item"
          />
        </div>
      </div>
    </FSFadeOut>
  </FSCol>
</template>
  
<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType, type StyleValue } from "vue";

import { indexesInWindow, placeItems, sizeToVar, varToSize, wrapLayout, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";
import { provideEagerImages, useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";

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
      // Un item `null` n'est pas encore reçu (liste chargée par blocs) : il garde sa place et affiche le slot
      // `placeholder`.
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
  // `update:range` : les items rendus (`VirtualRange`), à chaque fois qu'ils changent.
  // `click:item`, `auxclick:item` : un clic sur un item reçu (l'item, puis l'événement).
  emits: ["update:range", "click:item", "auxclick:item"],
  setup(props, { emit }) {
    // Les lignes rendues d'avance, hors de l'écran, chargent leurs images tout de suite.
    provideEagerImages();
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

    // Les items des rangées visibles, dans la fenêtre ramenée au repère des tuiles (y part du haut de la liste).
    const renderedRange = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value - scrollTop.value;
      const { perRow, rows } = layout.value;
      const { first, end } = indexesInWindow(rows, absTop - offset, absBottom - offset);
      return { first: Math.min(props.items.length, first * perRow), end: Math.min(props.items.length, end * perRow) };
    });

    // Le premier et le dernier item rendus : des nombres, qui ne changent qu'en passant d'un item à l'autre. Les items
    // rendus, et le rendu de la liste et de ses cellules, ne suivent qu'eux, et non chaque pixel de défilement.
    const renderedFirst = computed((): number => renderedRange.value.first);

    const renderedEnd = computed((): number => renderedRange.value.end);

    const renderedItems = computed(() => placeItems(props.items, props.itemKey, renderedFirst.value, renderedEnd.value, layout.value.place));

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

    // Le haut de la liste est visible, et elle n'a pas défilé : sa première rangée est à l'écran.
    const isAtTop = (): boolean => top.value >= viewportTop.value - 1 && scrollTop.value <= 0;

    const onClickItem = (item: unknown, event: MouseEvent): void => {
      if (item != null) {
        emit("click:item", item, event);
      }
    };

    const onAuxclickItem = (item: unknown, event: MouseEvent): void => {
      if (item != null) {
        emit("auxclick:item", item, event);
      }
    };

    watch([renderedFirst, renderedEnd], ([first, end]) => emit("update:range", { first, end }));

    return {
      props,
      anchor,
      anchorBox,
      anchorStyle,
      scrollToIndex,
      isAtTop,
      root,
      renderedItems,
      itemStyles,
      containerStyle,
      onClickItem,
      onAuxclickItem,
      onScroll,
      refresh
    };
  }
});
</script>