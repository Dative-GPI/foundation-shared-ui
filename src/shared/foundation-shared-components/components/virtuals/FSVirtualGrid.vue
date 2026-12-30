<template>
  <FSCol
    ref="root"
    role="table"
    :aria-rowcount="ariaRowCount"
    :class="classes"
    :height="rootHeight"
    gap="0"
    v-resize="refresh"
    :style="containerStyle"
  >
    <div
      v-if="anchorInRoot"
      ref="anchor"
      class="fs-virtual-anchor"
      :style="anchorStyle"
    />
    <!--
      L'en-tête est hors de la zone qui défile horizontalement : quand la grille défile avec la page, il y reste collé
      (sticky) sans JavaScript ; avec une hauteur, il est au-dessus de la zone qui défile. Il suit le défilement
      horizontal des lignes.
    -->
    <div
      v-if="props.showHeader"
      ref="headerViewport"
      class="fs-virtual-grid__header-viewport"
    >
      <div
        role="row"
        aria-rowindex="1"
        class="fs-virtual-grid__header"
      >
        <div
          v-for="(header, col) in props.columns"
          :key="col"
          role="columnheader"
          :class="headerClasses[col]"
          v-bind="headerAria[col]"
        >
          <slot
            name="header"
            v-bind="{ header }"
          >
            {{ header.text }}
          </slot>
        </div>
      </div>
    </div>
    <FSFadeOut
      ref="container"
      class="fs-virtual-grid__scroller"
      :scrollOutside="scrollerScrollOutside"
      :hideHorizontalOverflow="false"
      :hideVerticalOverflow="followsParentScroll"
      @scroll="onScrollerScroll"
    >
      <div
        v-if="anchorInScroller"
        ref="anchor"
        class="fs-virtual-anchor"
        :style="anchorStyle"
      />
      <div
        class="fs-virtual-grid__body"
      >
        <div
          class="fs-virtual-grid__container"
        >
          <!--
            Chaque ligne est un composant : quand une ligne entre ou sort, les autres, dont rien n'a changé, ne sont pas
            rendues de nouveau. Elle lit les slots de la grille, avec les props de sa ligne.
          -->
          <FSVirtualGridRow
            v-for="item in renderedItems"
            :key="item.key"
            :item="item.item"
            :itemKey="item.key"
            :index="item.index"
            :y="item.y"
            :height="item.height"
            :columns="props.columns"
            :cellClasses="cellClasses"
            :headerRowsCount="headerRowsCount"
            :rowAttrs="props.rowAttrs"
            :gridSlots="slots"
            @click:row="onClickRow"
            @auxclick:row="onAuxclickRow"
          />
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
import { Comment, Fragment, computed, defineComponent, h, isVNode, ref, watch, type PropType, type Slots, type StyleValue, type VNode, type VNodeArrayChildren } from "vue";
import { provideEagerImages, useColors, useElementPosition, useStickyOffset, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { axisLayout, DEFAULT_COLUMN_WIDTH, indexesInWindow, placeItems, sizeToVar, varToSize, type VirtualGridColumn, type VirtualItemKey, type VirtualRowAttrs } from "@dative-gpi/foundation-shared-components/utils";


import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

// Un slot qui ne rend que des commentaires (un `v-if` faux) ne rend rien : la ligne affiche alors ses cellules, comme le
// contenu par défaut d'un `<slot>`.
const rendersSomething = (nodes: VNodeArrayChildren): boolean => nodes.some(node => !isVNode(node)
  || (node.type !== Comment && !(node.type === Fragment && Array.isArray(node.children) && !rendersSomething(node.children))));

// Une ligne de la grille, interne à elle. Un composant, pour que Vue compare ses props : quand les lignes rendues changent,
// celles qui restent ne sont pas rendues de nouveau. Elle appelle les slots de la grille (`row`, `cell.<colonne>`,
// `placeholder`) avec les props de la ligne, d'où une fonction de rendu : un gabarit ne rend que ses propres slots. Les
// données que ces slots lisent sont suivies par son rendu : elle se met à jour quand elles changent.
const FSVirtualGridRow = defineComponent({
  name: "FSVirtualGridRow",
  props: {
    // La ligne de la liste ; `null` si elle n'est pas encore reçue.
    item: {
      type: Object as PropType<Record<string, any> | null>,
      required: false,
      default: null
    },
    itemKey: {
      type: [String, Number],
      required: true
    },
    index: {
      type: Number,
      required: true
    },
    y: {
      type: Number,
      required: true
    },
    height: {
      type: Number,
      required: true
    },
    columns: {
      type: Array as PropType<VirtualGridColumn[]>,
      required: true
    },
    cellClasses: {
      type: Array as PropType<string[][]>,
      required: true
    },
    headerRowsCount: {
      type: Number,
      required: true
    },
    rowAttrs: {
      type: [Function, null] as PropType<VirtualRowAttrs | null>,
      required: false,
      default: null
    },
    gridSlots: {
      type: Object as PropType<Slots>,
      required: true
    }
  },
  emits: {
    "click:row": (item: unknown, event: MouseEvent) => item != null && event instanceof MouseEvent,
    "auxclick:row": (item: unknown, event: MouseEvent) => item != null && event instanceof MouseEvent
  },
  setup(props, { emit }) {
    const style = computed((): StyleValue => ({
      "--fs-virtual-grid-row-top": sizeToVar(props.y),
      "--fs-virtual-grid-row-size": sizeToVar(props.height)
    }));

    // Une ligne pas encore reçue n'a pas d'item à donner.
    const onClick = (event: MouseEvent): void => {
      if (props.item != null) {
        emit("click:row", props.item, event);
      }
    };

    const onAuxclick = (event: MouseEvent): void => {
      if (props.item != null) {
        emit("auxclick:row", props.item, event);
      }
    };

    const cells = (scope: object): VNode[] => props.columns.map((column, col) => h("div", {
      key: col,
      role: "cell",
      class: props.cellClasses[col]
    }, props.gridSlots[`cell.${column.value}`]?.(scope) ?? String(props.item?.[column.value as string] ?? "")));

    return () => {
      const scope = { key: props.itemKey, index: props.index, row: props.index, y: props.y, height: props.height, item: props.item };
      let content: VNodeArrayChildren;
      if (props.item == null) {
        content = props.gridSlots.placeholder?.(scope) ?? [];
      }
      else {
        const custom = props.gridSlots.row?.(scope);
        content = custom != null && rendersSomething(custom) ? custom : cells(scope);
      }
      const attrs = props.item != null && props.rowAttrs != null ? props.rowAttrs(props.item) : null;
      return h("div", {
        role: "row",
        class: ["fs-virtual-grid__row", attrs?.class],
        style: [style.value, attrs?.style],
        "aria-rowindex": props.headerRowsCount + props.index + 1,
        "aria-busy": props.item == null,
        onClick,
        onAuxclick
      }, content);
    };
  }
});

export default defineComponent({
  name: "FSVirtualGrid",
  components: {
    FSVirtualGridRow,
    FSFadeOut,
    FSCol
  },
  props: {
    items: {
      // Une ligne `null` n'est pas encore reçue (liste chargée par blocs) : elle garde sa place et affiche le slot
      // `placeholder`.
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
      type: Array as PropType<VirtualGridColumn[]>,
      required: true
    },
    rowHeight: {
      // La hauteur de l'en-tête, et des lignes sans `itemHeight`.
      type: Number,
      required: true
    },
    itemHeight: {
      // La hauteur d'une ligne reçue, quand elles n'ont pas toutes la même (séparateur d'un groupe). Calculée une fois par
      // ligne, sur l'objet brut. Une ligne pas encore reçue a la hauteur `rowHeight`.
      // `any` : la ligne est celle du consommateur (voir `items`).
      type: [Function, null] as PropType<((item: any) => number) | null>,
      required: false,
      default: null
    },
    rowAttrs: {
      // Une classe et un style de plus pour une ligne reçue, selon son item : son fond, par exemple.
      type: [Function, null] as PropType<VirtualRowAttrs | null>,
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
    },
    showHeader: {
      type: Boolean,
      required: false,
      default: true
    },
    topOffset: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: null
    }
  },
  // `update:range` : les lignes rendues (`VirtualRange`), à chaque fois qu'elles changent.
  // `click:row`, `auxclick:row` : un clic sur une ligne reçue (l'item, puis l'événement), du bouton principal ou d'un
  // autre (molette).
  emits: ["update:range", "click:row", "auxclick:row"],
  setup(props, { emit, slots }) {
    // Les lignes rendues d'avance, hors de l'écran, chargent leurs images tout de suite.
    provideEagerImages();
    const { getColors } = useColors();

    const backgrounds = getColors(ColorEnum.Background);

    const root = ref<InstanceType<typeof FSCol> | null>(null);
    const headerViewport = ref<HTMLElement | null>(null);
    const container = ref<InstanceType<typeof FSFadeOut> | null>(null);
    const scrollbar = ref<InstanceType<typeof FSFadeOut> | null>(null);
    const scrollbarHeight = ref(0);
    // Position horizontale que la synchronisation vient d'écrire dans la zone qui défile et dans la barre.
    const scrollerSyncedScrollLeft = ref<number | null>(null);
    const scrollbarSyncedScrollLeft = ref<number | null>(null);

    const { top, scrollTop, scrollLeft, refresh, onScroll, viewportTop, viewportBottom, width } = useElementPosition(root, [".fs-fade-out", ...props.scrollableParentSelectors]);
    const stickyOffset = useStickyOffset();
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    // Sans hauteur, la grille prend la hauteur de toutes ses lignes et défile avec la page ou le FSFadeOut parent. Ses
    // lignes sont à leur place dans cette hauteur : c'est le navigateur qui les fait défiler, sans attendre le
    // JavaScript. Son en-tête est collé (sticky) en haut de la partie visible, et une barre de défilement horizontal en
    // bas, dès que la grille y apparaît. Avec une hauteur, elle défile elle-même, sous son en-tête.
    const followsParentScroll = computed((): boolean => props.height == null);
    // Sans `topOffset`, l'en-tête se colle sous ce qui reste collé en haut du parent qui défile (le titre d'une vue).
    // Une grille qui défile seule (`height`) colle le sien en haut de son propre défilement.
    const actualTopOffset = computed((): number => {
      if (props.topOffset != null) {
        return varToSize(props.topOffset);
      }
      return followsParentScroll.value ? stickyOffset.value : 0;
    });

    const rowSize = computed((): number => varToSize(props.rowHeight) + varToSize(props.gap));

    const headerSize = computed((): number => props.showHeader ? rowSize.value : 0);

    // La position de chaque ligne : calculée sans rien stocker quand elles ont toutes la même hauteur.
    const layout = computed(() => {
      const itemHeight = props.itemHeight;
      return itemHeight
        ? axisLayout(props.items, item => item == null ? props.rowHeight : itemHeight(item), varToSize(props.gap), false)
        : axisLayout(props.items, props.rowHeight, varToSize(props.gap), false);
    });

    const rowsHeight = computed((): number => layout.value.total);

    const totalHeight = computed((): number => headerSize.value + rowsHeight.value);

    // La barre a sa place sous la dernière ligne, pour que celle-ci reste visible au bout du défilement.
    const rootHeight = computed(() => followsParentScroll.value ? totalHeight.value + scrollbarHeight.value : props.height);


    // Quand la grille défile avec son parent, c'est lui qui affiche la barre verticale.
    const scrollerScrollOutside = computed((): boolean => props.scrollOutside && !followsParentScroll.value);

    // L'ancre est dans la hauteur totale de la grille quand elle défile avec son parent, parmi ses lignes sinon.
    const anchorInRoot = computed((): boolean => anchorBox.value != null && followsParentScroll.value);

    const anchorInScroller = computed((): boolean => anchorBox.value != null && !followsParentScroll.value);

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

    // Position de chaque ligne à l'écran comme si toutes étaient rendues : sous l'en-tête, en haut de la grille.
    // Quand la grille défile avec son parent, son propre défilement vertical reste à 0.
    const renderedRange = computed(() => {
      const { absTop, absBottom } = visibleWindow.value;
      const offset = top.value + headerSize.value - scrollTop.value;
      return indexesInWindow(layout.value, absTop - offset, absBottom - offset);
    });

    // Le premier et le dernier item rendus : des nombres, qui ne changent qu'en passant d'un item à l'autre. Les items
    // rendus, et le rendu de la liste et de ses cellules, ne suivent qu'eux, et non chaque pixel de défilement.
    const renderedFirst = computed((): number => renderedRange.value.first);

    const renderedEnd = computed((): number => renderedRange.value.end);

    const renderedItems = computed(() => placeItems(props.items, props.itemKey, renderedFirst.value, renderedEnd.value, index => ({
      row: index,
      y: layout.value.start(index),
      height: layout.value.size(index)
    })));

    // Les lignes hors de la fenêtre ne sont pas dans le DOM : ARIA dit combien la table en a, en-tête compris, et
    // laquelle est chaque ligne rendue.
    const headerRowsCount = computed((): number => props.showHeader ? 1 : 0);

    const ariaRowCount = computed((): number => props.items.length + headerRowsCount.value);


    // Une colonne centrée l'est dans son en-tête et dans ses cellules.
    const alignedClasses = (element: string): string[][] => props.columns.map(({ align }) => align === "center" || align === "end"
      ? [element, `${element}--${align}`]
      : [element]);

    const headerClasses = computed((): string[][] => alignedClasses("fs-virtual-grid__header-cell"));

    const cellClasses = computed((): string[][] => alignedClasses("fs-virtual-grid__cell"));

    // Le sens du tri, sur l'en-tête de la seule colonne qui trie la liste.
    const headerAria = computed(() => props.columns.map(column => column.sort ? { "aria-sort": column.sort } : {}));

    const columnsWidth = computed(() => {
      const columns = props.columns.map(col => varToSize(col.width || DEFAULT_COLUMN_WIDTH));
      const totalWidth = columns.reduce((acc, width) => acc + width, 0) + (props.columns.length - 1) * varToSize(props.gap);
      const growableWidth = props.columns.filter(col => col.grow).reduce((acc, col) => acc + varToSize(col.width || DEFAULT_COLUMN_WIDTH), 0);
      
      if (totalWidth > width.value) {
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
      "--fs-virtual-grid-sticky-top": sizeToVar(actualTopOffset.value),
      "--fs-virtual-grid-width": sizeToVar(columnsWidth.value.reduce((acc, size) => acc + size, 0) + Math.max(0, props.columns.length - 1) * varToSize(props.gap)),
      "--fs-virtual-grid-row-height": sizeToVar(props.rowHeight),
      "--fs-virtual-grid-template-columns": columnsWidth.value.map(size => sizeToVar(size)).join(" "),
      "--fs-virtual-grid-gap": sizeToVar(props.gap),
      "--fs-virtual-grid-height": sizeToVar(rowsHeight.value),
      "--fs-virtual-grid-header-background-color": backgrounds.base,
    }));

    // La barre a sa place sous la dernière ligne : sa hauteur se mesure une fois affichée.
    const measureScrollbar = (): void => {
      scrollbarHeight.value = scrollbar.value ? (scrollbar.value.$el as HTMLElement).offsetHeight : 0;
    };

    // La barre et la zone qui défile défilent ensemble horizontalement, chacune à partir de l'autre.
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

    // L'en-tête suit le défilement horizontal des lignes ; le défilement vertical ne le touche pas.
    const syncHeader = (scrollLeftValue: number): void => {
      if (headerViewport.value && headerViewport.value.scrollLeft !== scrollLeftValue) {
        headerViewport.value.scrollLeft = scrollLeftValue;
      }
    };

    const onScrollerScroll = (event: Event) => {
      onScroll(event);
      const scroller = event.target as HTMLElement;
      syncHeader(scroller.scrollLeft);
      if (scrollbar.value) {
        scrollbarSyncedScrollLeft.value = syncScrollLeft(scroller, scrollbar.value.$el as HTMLElement, scrollerSyncedScrollLeft.value);
        scrollerSyncedScrollLeft.value = null;
      }
    };

    // L'en-tête suit tout de suite, sans attendre l'événement `scroll` de la zone que la barre vient de déplacer.
    const onScrollbarScroll = () => {
      if (scrollbar.value && container.value) {
        const scroller = container.value.$el as HTMLElement;
        scrollerSyncedScrollLeft.value = syncScrollLeft(scrollbar.value.$el as HTMLElement, scroller, scrollbarSyncedScrollLeft.value);
        scrollbarSyncedScrollLeft.value = null;
        syncHeader(scroller.scrollLeft);
      }
    };

    // Amène l'item `index` dans la zone visible, même s'il n'est pas rendu ; ne fait rien hors de la liste.
    // L'ancre est dans la hauteur totale de la grille, sous son en-tête, quand elle défile avec son parent ; parmi ses
    // lignes, sous lesquelles l'en-tête n'est pas, sinon.
    const scrollToIndex = async (index: number, options: Partial<VirtualScrollOptions> = {}): Promise<void> => {
      if (index < 0 || index >= props.items.length) {
        return;
      }
      // Sous l'en-tête, à la position horizontale actuelle, qui ne change pas.
      await scrollToBox({
        x: followsParentScroll.value ? 0 : scrollLeft.value,
        y: (followsParentScroll.value ? headerSize.value : 0) + layout.value.start(index),
        width: 1,
        height: layout.value.size(index),
        scrollMarginTop: followsParentScroll.value ? headerSize.value + actualTopOffset.value : 0
      }, options);
    };

    // Le haut de la grille est visible, et elle n'a pas défilé : sa première ligne est à l'écran.
    const isAtTop = (): boolean => top.value >= viewportTop.value - 1 && scrollTop.value <= 0;

    const onClickRow = (item: unknown, event: MouseEvent): void => {
      emit("click:row", item, event);
    };

    const onAuxclickRow = (item: unknown, event: MouseEvent): void => {
      emit("auxclick:row", item, event);
    };

    // Après le rendu : la barre est affichée ou masquée, et mesurable.
    watch([width, totalHeight, horizontalOverflow], measureScrollbar, { flush: "post" });

    // Les deux bornes sont comparées : un défilement de quelques pixels, qui rend les mêmes lignes, ne lève rien.
    watch([renderedFirst, renderedEnd], ([first, end]) => emit("update:range", { first, end }));

    return {
      props,
      root,
      headerViewport,
      container,
      scrollbar,
      anchor,
      anchorBox,
      anchorStyle,
      classes,
      rootHeight,
      followsParentScroll,
      scrollerScrollOutside,
      anchorInRoot,
      anchorInScroller,
      horizontalOverflow,
      slots,
      renderedItems,
      headerRowsCount,
      ariaRowCount,
      headerAria,
      headerClasses,
      cellClasses,
      containerStyle,
      refresh,
      onScroll,
      onScrollerScroll,
      onScrollbarScroll,
      onClickRow,
      onAuxclickRow,
      scrollToIndex,
      isAtTop
    };
  }
});
</script>