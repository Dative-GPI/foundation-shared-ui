<template>
  <FSCol
    ref="root"
    class="fs-virtual-grid"
    :height="props.height"
    v-bind="$attrs"
    v-resize="refresh"
    :style="containerStyle"
    @mouseleave="hover = false"
    @mouseenter="hover = true"
  >
    <FSFadeOut
      height="100%"
      :scrollOutside="props.scrollOutside"
      :hideHorizontalOverflow="false"
      @scroll="onRealScroll"
      ref="container"
    >
      <div 
        class="fs-virtual-grid__container"
      >
        <div
          v-if="anchorBox"
          ref="anchor"
          class="fs-virtual-anchor"
          :style="anchorStyle"
        />
        <template
          v-if="props.showHeader"
        >
          <div
            class="fs-virtual-grid__header"
          >
            <div
              v-for="(header, col) in props.columns"
              :key="col"
              class="fs-virtual-grid__header-cell"
              :style="{
                gridRow: 1,
                gridColumn: col + 1,
              }"
            >
              <slot 
                name="header"
                v-bind="{ header }"
              >
                {{ header.text }}
              </slot>
            </div>
          </div>
        </template>

        <div
          v-for="item in renderedItems"
          :key="item.key"
          class="fs-virtual-grid__row"
          :style="{ '--fs-virtual-grid-row': item.row + 2 }"
        >
          <slot 
            name="row"
            v-bind="item"
          >
            <div
              v-for="(column, col) in props.columns"
              :key="col"
              class="fs-virtual-grid__cell"
              :style="{ gridColumn: col + 1 }"
            >
              <slot 
                :name="`cell.${column.value}`"
                v-bind="item"
              >
                {{ item.item[column.value] }}
              </slot>
            </div>
          </slot>
        </div>
      </div>
    </FSFadeOut>


    <FSFadeOut
      class="fs-virtual-grid__scrollbar-container"
      :hideHorizontalOverflow="false"
      :hideVerticalOverflow="true"
      :scrollOutside="true"
      :alwaysShowScrollbar="true"
      @scroll="onFakeScroll"
      ref="scrollbar"
      v-show="showScrollbar"
    >
      <div
        class="fs-virtual-grid__scrollbar-content"
      >
      </div>
    </FSFadeOut>
  </FSCol>
</template>

<script lang="ts">
import { ref, computed, defineComponent, type PropType, type StyleValue } from "vue";
import { useColors, useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { isInWindow, sizeToVar, varToSize, virtualItemKey, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";

import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

export default defineComponent({
  name: "FSVirtualGrid",
  components: {
    FSFadeOut,
    FSCol
  },
  props: {
    items: {
      type: Array as PropType<any[]>,
      required: true
    },
    itemKey: {
      type: [String, Function] as PropType<VirtualItemKey>,
      required: false,
      default: "id"
    },
    height: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    },
    gap: {
      type: Number,
      required: false,
      default: 0
    },
    columns: {
      type: Array as PropType<Column[]>,
      required: true
    },
    rowHeight: {
      type: Number,
      required: true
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
      default: () => []
    },
    showHeader: {
      type: Boolean,
      default: true
    },
    topOffset: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    }
  },
  setup(props) {
    const { getColors } = useColors();

    const backgrounds = getColors(ColorEnum.Background);

    const root = ref<HTMLElement | null>(null);
    const scrollbar = ref<typeof FSFadeOut | null>(null);
    const container = ref<typeof FSFadeOut | null>(null);
    const hover = ref(false);

    const { top, scrollTop, scrollLeft, refresh, onScroll, viewportTop, viewportBottom, width, height } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    const visibleWindow = computed(() => {
      const absTop = viewportTop.value - props.bufferHeight;
      const absBottom = viewportBottom.value + props.bufferHeight;
      return { absTop, absBottom };
    });

    const showScrollbar = computed(() => {
      const topVisible = viewportTop.value < viewportBottom.value;
      const bottomVisible = viewportBottom.value === top.value + height.value
      const scrollX = width.value < containerWidth.value
      return scrollX && topVisible && !bottomVisible && hover.value;
    });

    const computedItems = computed(() => {
      if (!props.items.length) {
        return [];
      }

      return props.items.map((item, index) => {
        return {
          key: virtualItemKey(item, props.itemKey),
          row: index,
          index,
          item: item
        }
      });
    });

    const renderedItems = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;

      return computedItems.value.filter((item, index) => {
        const row = index;
        return isInWindow(row * (props.rowHeight + props.gap) + top.value - scrollTop.value, props.rowHeight, absTop, absBottom);
      })
    });

    const columnsWidth = computed(() => {
      const columns = props.columns.map(col => varToSize(col.width || 100));
      const totalWidth = columns.reduce((acc, width) => acc + width, 0) + (props.columns.length - 1) * varToSize(props.gap);
      const growableWidth = props.columns.filter(col => col.grow).reduce((acc, col) => acc + varToSize(col.width || 100), 0);
      
      if(totalWidth > width.value) {
        return columns;
      }

      const remainingWidth = width.value - totalWidth;
      const growableColumns = props.columns.filter(col => col.grow);

      const multiplyFactor = growableColumns.length > 0 ? remainingWidth / growableWidth : 1;

      return columns.map((width, index) => {
        if (props.columns[index].grow) {
          return varToSize(width) * (1 + multiplyFactor);
        }
        return varToSize(width);
      });
    });

    const containerWidth = computed(() => {
      return columnsWidth.value.reduce((acc, width) => acc + width, 0) + (props.columns.length - 1) * varToSize(props.gap);
    });

    const containerHeight = computed(() => {
      return (props.items.length + 1) * (varToSize(props.rowHeight) + varToSize(props.gap)) - varToSize(props.gap);
    });

    const containerStyle = computed(() : StyleValue => ({
      "--fs-virtual-grid-top": (Math.max(viewportTop.value, varToSize(props.topOffset)) - top.value + scrollTop.value) + "px",
      "--fs-virtual-grid-bottom": (viewportBottom.value - top.value) + "px",
      "--fs-virtual-grid-rows-count": (props.items.length + 1).toString(),
      "--fs-virtual-grid-row-height": sizeToVar(props.rowHeight),
      "--fs-virtual-grid-template-columns": columnsWidth.value.map(size => sizeToVar(size)).join(" "),
      "--fs-virtual-grid-gap": sizeToVar(props.gap),
      "--fs-virtual-grid-height": sizeToVar(containerHeight.value),
      "--fs-virtual-grid-header-background-color": backgrounds.base,
    }));

    const onFakeScroll = () => {
      if (!scrollbar.value || !container.value) {return;}

      const containerDiv = container.value.$el as HTMLElement;
      const scrollbarDiv = scrollbar.value.$el as HTMLElement;

      containerDiv.scrollLeft = scrollbarDiv.scrollLeft;
    };

    const onRealScroll = (event: Event) => {
      onScroll(event);

      if (!scrollbar.value || !container.value) {return;}
      
      const containerDiv = container.value.$el as HTMLElement;
      const scrollbarDiv = scrollbar.value.$el as HTMLElement;

      scrollbarDiv.scrollLeft = containerDiv.scrollLeft; 
    };

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      const item = computedItems.value[index];
      if (!item) {
        return;
      }
      // Sous l'en-tête, qui occupe la première ligne de la grille ; à la position horizontale actuelle, qui ne change pas.
      const rowSize = varToSize(props.rowHeight) + varToSize(props.gap);
      await scrollToBox({
        x: scrollLeft.value,
        y: (item.row + 1) * rowSize,
        width: 1,
        height: props.rowHeight,
        scrollMarginTop: props.showHeader ? rowSize : 0
      }, options);
    };

    return {
      props,
      anchor,
      anchorBox,
      anchorStyle,
      scrollToIndex,
      viewportTop,
      top,
      root,
      renderedItems,
      containerStyle,
      sizeToVar,
      refresh,
      onFakeScroll,
      onRealScroll,
      scrollbar,
      container,
      showScrollbar,
      hover
    };
  }
});


interface Column {
  text?: string | null;
  value: string;
  index: number;
  hidden: boolean;
  width?: string | number | null;
  grow?: boolean | null;  

  sortable?: boolean | null;
  sort?: ((a: any, b: any) => number) | null;
  sortRaw?: ((a: any, b: any) => number) | null;

  filterable?: boolean | null;
  fixedFilters?: { value: any, text: string }[] | null;
  methodFilter?: ((value: any, property: any) => boolean) | null;
  methodFilterRaw?: ((value: any, item: any) => boolean) | null;
  filter?: ((value: any, search: string, item: any) => boolean) | null;
}
</script>