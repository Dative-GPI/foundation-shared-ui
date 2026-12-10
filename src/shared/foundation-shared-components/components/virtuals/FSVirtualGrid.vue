<template>
  <FSCol
    ref="root"
    :class="classes"
    :height="rootHeight"
    gap="0"
    v-bind="$attrs"
    v-resize="refresh"
    :style="containerStyle"
  >
    <div
      v-if="anchorBox && followsParentScroll"
      ref="anchor"
      class="fs-virtual-anchor"
      :style="anchorStyle"
    />
    <FSFadeOut
      ref="container"
      class="fs-virtual-grid__scroller"
      :height="scrollerHeight"
      :scrollOutside="props.scrollOutside && !followsParentScroll"
      :hideHorizontalOverflow="false"
      :hideVerticalOverflow="followsParentScroll"
      @scroll="onStageScroll"
    >
      <div
        v-if="anchorBox && !followsParentScroll"
        ref="anchor"
        class="fs-virtual-anchor"
        :style="anchorStyle"
      />
      <div
        v-if="props.showHeader"
        class="fs-virtual-grid__header"
      >
        <div
          v-for="(header, col) in props.columns"
          :key="col"
          class="fs-virtual-grid__header-cell"
          :style="{ gridColumn: col + 1 }"
        >
          <slot 
            name="header"
            v-bind="{ header }"
          >
            {{ header.text }}
          </slot>
        </div>
      </div>
      <div
        class="fs-virtual-grid__body"
      >
        <div
          v-css-vars="() => ({ '--fs-virtual-grid-offset': sizeToVar(-stageOffset) })"
          class="fs-virtual-grid__container"
        >
          <div
            v-for="item in renderedItems"
            :key="item.key"
            class="fs-virtual-grid__row"
            :style="{ '--fs-virtual-grid-row': item.row + 1 }"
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
      </div>
    </FSFadeOut>
    <FSFadeOut
      v-if="followsParentScroll"
      v-show="horizontalOverflow"
      ref="scrollbar"
      class="fs-virtual-grid__scrollbar"
      :scrollOutside="false"
      :hideHorizontalOverflow="false"
      :hideVerticalOverflow="true"
      :alwaysShowScrollbar="true"
      @scroll="onScrollbarScroll"
    >
      <div
        class="fs-virtual-grid__scrollbar-content"
      />
    </FSFadeOut>
  </FSCol>
</template>

<script lang="ts">
import { ref, computed, defineComponent, watch, type PropType, type StyleValue } from "vue";
import { useColors, useElementPosition, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { itemsInWindow, sizeToVar, varToSize, virtualItemKey, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";

import { vCssVars } from "@dative-gpi/foundation-shared-components/directives";

import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

export default defineComponent({
  name: "FSVirtualGrid",
  components: {
    FSFadeOut,
    FSCol
  },
  directives: {
    cssVars: vCssVars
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

    const root = ref<typeof FSCol | null>(null);
    const container = ref<typeof FSFadeOut | null>(null);
    const scrollbar = ref<typeof FSFadeOut | null>(null);
    // Hauteur de la zone qui défile et décalage de son contenu, quand la grille défile avec la page ou un FSFadeOut parent.
    const stageHeight = ref(0);
    // Le décalage change à chaque défilement, après le rendu : `v-css-vars` l'écrit sur le seul conteneur des lignes,
    // sans second rendu de la grille.
    const stageOffset = ref(0);
    const scrollbarHeight = ref(0);
    // Position horizontale que la synchronisation vient d'écrire dans la scène et dans la barre.
    const stageSyncedScrollLeft = ref<number | null>(null);
    const scrollbarSyncedScrollLeft = ref<number | null>(null);

    const { top, scrollTop, scrollLeft, refresh, onScroll, viewportTop, viewportBottom, width } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    // Sans hauteur, la grille prend la hauteur de toutes ses lignes et défile avec la page ou le FSFadeOut parent.
    // Elle ne montre alors qu'une scène collée (sticky) en haut de la partie visible, dont le contenu est décalé
    // à chaque défilement, et une barre de défilement horizontal collée en bas de la partie visible dès que la grille
    // y apparaît : ni l'en-tête ni la barre ne bougent pendant le défilement vertical, aucun JS ne les replace.
    // Avec une hauteur, elle défile elle-même : l'en-tête est collé en haut de son propre défilement.
    const followsParentScroll = computed((): boolean => props.height == null);

    const rowSize = computed((): number => varToSize(props.rowHeight) + varToSize(props.gap));

    const headerSize = computed((): number => props.showHeader ? rowSize.value : 0);

    const rowsHeight = computed((): number => Math.max(0, props.items.length * rowSize.value - varToSize(props.gap)));

    const totalHeight = computed((): number => headerSize.value + rowsHeight.value);

    // La barre a sa place sous la dernière ligne, pour que celle-ci reste visible au bout du défilement.
    const rootHeight = computed(() => followsParentScroll.value ? totalHeight.value + scrollbarHeight.value : props.height);

    const scrollerHeight = computed((): number | string => followsParentScroll.value ? stageHeight.value : "100%");

    const classes = computed((): string[] => {
      const classNames = ["fs-virtual-grid"];
      if (followsParentScroll.value) {
        classNames.push("fs-virtual-grid--sticky");
      }
      return classNames;
    });

    const visibleWindow = computed(() => {
      const absTop = viewportTop.value - props.bufferHeight;
      const absBottom = viewportBottom.value + props.bufferHeight;
      return { absTop, absBottom };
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

    // Position de chaque ligne à l'écran comme si toutes étaient rendues : sous l'en-tête, en haut de la grille.
    // Quand la grille défile avec son parent, son propre défilement vertical reste à 0.
    const renderedItems = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value + headerSize.value - scrollTop.value;
      const size = rowSize.value;
      const height = props.rowHeight;
      return itemsInWindow(computedItems.value, item => item.row * size, () => height, absTop - offset, absBottom - offset);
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

    const horizontalOverflow = computed((): boolean => {
      const columnsTotalWidth = columnsWidth.value.reduce((acc, size) => acc + size, 0) + (props.columns.length - 1) * varToSize(props.gap);
      return columnsTotalWidth > width.value + 1;
    });

    const containerStyle = computed(() : StyleValue => ({
      "--fs-virtual-grid-sticky-top": sizeToVar(varToSize(props.topOffset)),
      "--fs-virtual-grid-rows-count": props.items.length.toString(),
      "--fs-virtual-grid-row-height": sizeToVar(props.rowHeight),
      "--fs-virtual-grid-template-columns": columnsWidth.value.map(size => sizeToVar(size)).join(" "),
      "--fs-virtual-grid-gap": sizeToVar(props.gap),
      "--fs-virtual-grid-height": sizeToVar(rowsHeight.value),
      "--fs-virtual-grid-header-background-color": backgrounds.base,
    }));

    // La scène prend la hauteur du parent qui défile, sous `topOffset` : collée, elle en occupe toute la partie visible.
    // Son contenu est décalé d'autant qu'elle est descendue dans la grille : chaque ligne reste à sa place.
    const syncStage = () => {
      if (!followsParentScroll.value || !root.value || !container.value) {
        return;
      }
      const rootElement = root.value.$el as HTMLElement;
      const stageElement = container.value.$el as HTMLElement;
      const scroller = rootElement.parentElement?.closest([".fs-fade-out", ...props.scrollableParentSelectors].join(", "));
      const available = (scroller ? scroller.clientHeight : window.innerHeight) - varToSize(props.topOffset);

      scrollbarHeight.value = scrollbar.value ? (scrollbar.value.$el as HTMLElement).offsetHeight : 0;
      stageHeight.value = Math.max(0, Math.min(totalHeight.value, available));
      stageOffset.value = Math.max(0, stageElement.getBoundingClientRect().top - rootElement.getBoundingClientRect().top);
    };

    // La barre et la scène défilent ensemble horizontalement, chacune à partir de l'autre.
    // Le défilement qu'une écriture provoque n'est pas recopié en retour : il arrive une image plus tard,
    // avec une position déjà dépassée par l'élément de départ, et l'écrire là-bas annulerait son défilement
    // animé (molette avec défilement fluide), qui n'avancerait plus que d'une image par cran.
    const syncScrollLeft = (from: HTMLElement, to: HTMLElement, fromSynced: number | null): number | null => {
      if (fromSynced != null && Math.abs(from.scrollLeft - fromSynced) < 1) {
        return null;
      }
      if (Math.abs(to.scrollLeft - from.scrollLeft) < 1) {
        return null;
      }
      to.scrollLeft = from.scrollLeft;
      return to.scrollLeft;
    };

    const onStageScroll = (event: Event) => {
      onScroll(event);
      if (scrollbar.value && container.value) {
        scrollbarSyncedScrollLeft.value = syncScrollLeft(container.value.$el as HTMLElement, scrollbar.value.$el as HTMLElement, stageSyncedScrollLeft.value);
        stageSyncedScrollLeft.value = null;
      }
    };

    const onScrollbarScroll = () => {
      if (scrollbar.value && container.value) {
        stageSyncedScrollLeft.value = syncScrollLeft(scrollbar.value.$el as HTMLElement, container.value.$el as HTMLElement, scrollbarSyncedScrollLeft.value);
        scrollbarSyncedScrollLeft.value = null;
      }
    };

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    // L'ancre est dans la hauteur totale de la grille quand elle défile avec son parent, dans son contenu sinon.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      const item = computedItems.value[index];
      if (!item) {
        return;
      }
      // Sous l'en-tête, à la position horizontale actuelle, qui ne change pas.
      await scrollToBox({
        x: followsParentScroll.value ? 0 : scrollLeft.value,
        y: headerSize.value + item.row * rowSize.value,
        width: 1,
        height: props.rowHeight,
        scrollMarginTop: headerSize.value + (followsParentScroll.value ? varToSize(props.topOffset) : 0)
      }, options);
    };

    // Après le rendu : la barre est affichée ou masquée, et mesurable. Avant l'affichage quand même :
    // Vue enchaîne le rendu du décalage dans le même passage.
    watch([top, viewportTop, viewportBottom, totalHeight, horizontalOverflow], syncStage, { flush: "post" });

    return {
      props,
      root,
      container,
      stageOffset,
      scrollbar,
      anchor,
      anchorBox,
      anchorStyle,
      classes,
      rootHeight,
      scrollerHeight,
      followsParentScroll,
      horizontalOverflow,
      renderedItems,
      containerStyle,
      sizeToVar,
      refresh,
      onScroll,
      onStageScroll,
      onScrollbarScroll,
      scrollToIndex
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