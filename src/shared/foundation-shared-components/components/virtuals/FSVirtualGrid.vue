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
    <FSFadeOut
      ref="container"
      class="fs-virtual-grid__scroller"
      :height="scrollerHeight"
      :scrollOutside="scrollerScrollOutside"
      :hideHorizontalOverflow="false"
      :hideVerticalOverflow="followsParentScroll"
      @scroll="onStageScroll"
    >
      <div
        v-if="anchorInStage"
        ref="anchor"
        class="fs-virtual-anchor"
        :style="anchorStyle"
      />
      <div
        v-if="props.showHeader"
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
      <div
        class="fs-virtual-grid__body"
      >
        <div
          v-css-vars="stageVars"
          class="fs-virtual-grid__container"
        >
          <div
            v-for="(item, index) in renderedItems"
            :key="item.key"
            role="row"
            class="fs-virtual-grid__row"
            :style="rowStyles[index]"
            v-bind="rowAria[index]"
            @click="onClickRow(item.item, $event)"
            @auxclick="onAuxclickRow(item.item, $event)"
          >
            <slot
              v-if="item.item"
              name="row"
              v-bind="item"
            >
              <div
                v-for="(column, col) in props.columns"
                :key="col"
                role="cell"
                :class="cellClasses[col]"
              >
                <slot
                  :name="`cell.${column.value}`"
                  v-bind="item"
                >
                  {{ item.item[column.value] }}
                </slot>
              </div>
            </slot>
            <slot
              v-else
              name="placeholder"
              v-bind="item"
            />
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
import { useColors, useElementPosition, useStickyOffset, useVirtualAnchor, type VirtualScrollOptions } from "@dative-gpi/foundation-shared-components/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { axisLayout, indexesInWindow, placeItems, sizeToVar, varToSize, type VirtualGridColumn, type VirtualItemKey } from "@dative-gpi/foundation-shared-components/utils";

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
  setup(props, { emit }) {
    const { getColors } = useColors();

    const backgrounds = getColors(ColorEnum.Background);

    const root = ref<InstanceType<typeof FSCol> | null>(null);
    const container = ref<InstanceType<typeof FSFadeOut> | null>(null);
    const scrollbar = ref<InstanceType<typeof FSFadeOut> | null>(null);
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
    const stickyOffset = useStickyOffset();
    const { anchor, anchorBox, anchorStyle, scrollToBox } = useVirtualAnchor("vertical");

    // Sans hauteur, la grille prend la hauteur de toutes ses lignes et défile avec la page ou le FSFadeOut parent.
    // Elle ne montre alors qu'une scène collée (sticky) en haut de la partie visible, dont le contenu est décalé
    // à chaque défilement, et une barre de défilement horizontal collée en bas de la partie visible dès que la grille
    // y apparaît : ni l'en-tête ni la barre ne bougent pendant le défilement vertical, aucun JS ne les replace.
    // Avec une hauteur, elle défile elle-même : l'en-tête est collé en haut de son propre défilement.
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

    const scrollerHeight = computed((): number | string => followsParentScroll.value ? stageHeight.value : "100%");

    // Quand la grille défile avec son parent, c'est lui qui affiche la barre verticale.
    const scrollerScrollOutside = computed((): boolean => props.scrollOutside && !followsParentScroll.value);

    // L'ancre est dans la hauteur totale de la grille quand elle défile avec son parent, dans la scène sinon.
    const anchorInRoot = computed((): boolean => anchorBox.value != null && followsParentScroll.value);

    const anchorInStage = computed((): boolean => anchorBox.value != null && !followsParentScroll.value);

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

    const renderedItems = computed(() => placeItems(props.items, props.itemKey, renderedRange.value.first, renderedRange.value.end, index => ({
      row: index,
      y: layout.value.start(index),
      height: layout.value.size(index)
    })));

    const rowStyles = computed((): StyleValue[] => renderedItems.value.map(item => ({
      "--fs-virtual-grid-row-top": sizeToVar(item.y),
      "--fs-virtual-grid-row-size": sizeToVar(item.height)
    })));

    // Les lignes hors de la fenêtre ne sont pas dans le DOM : ARIA dit combien la table en a, en-tête compris, et
    // laquelle est chaque ligne rendue.
    const headerRowsCount = computed((): number => props.showHeader ? 1 : 0);

    const ariaRowCount = computed((): number => props.items.length + headerRowsCount.value);

    const rowAria = computed(() => renderedItems.value.map(item => ({
      "aria-rowindex": headerRowsCount.value + item.row + 1,
      "aria-busy": item.item == null
    })));

    // Une colonne centrée l'est dans son en-tête et dans ses cellules.
    const headerClasses = computed((): string[][] => props.columns.map(column => column.align === "center"
      ? ["fs-virtual-grid__header-cell", "fs-virtual-grid__header-cell--center"]
      : ["fs-virtual-grid__header-cell"]));

    const cellClasses = computed((): string[][] => props.columns.map(column => column.align === "center"
      ? ["fs-virtual-grid__cell", "fs-virtual-grid__cell--center"]
      : ["fs-virtual-grid__cell"]));

    // Le sens du tri, sur l'en-tête de la seule colonne qui trie la liste.
    const headerAria = computed(() => props.columns.map(column => column.sort ? { "aria-sort": column.sort } : {}));

    const columnsWidth = computed(() => {
      const columns = props.columns.map(col => varToSize(col.width || 100));
      const totalWidth = columns.reduce((acc, width) => acc + width, 0) + (props.columns.length - 1) * varToSize(props.gap);
      const growableWidth = props.columns.filter(col => col.grow).reduce((acc, col) => acc + varToSize(col.width || 100), 0);
      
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

    // Lu par `v-css-vars`, qui suit `stageOffset` lui-même : changer le décalage ne re-rend pas la grille.
    const stageVars = () => ({ "--fs-virtual-grid-offset": sizeToVar(-stageOffset.value) });

    // La scène prend la hauteur du parent qui défile, sous `topOffset` : collée, elle en occupe toute la partie visible.
    // Son contenu est décalé d'autant qu'elle est descendue dans la grille : chaque ligne reste à sa place.
    const syncStage = () => {
      if (!followsParentScroll.value || !root.value || !container.value) {
        return;
      }
      const rootElement = root.value.$el as HTMLElement;
      const stageElement = container.value.$el as HTMLElement;
      const scroller = rootElement.parentElement?.closest([".fs-fade-out", ...props.scrollableParentSelectors].join(", "));
      const available = (scroller ? scroller.clientHeight : window.innerHeight) - actualTopOffset.value;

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
      if (index < 0 || index >= props.items.length) {
        return;
      }
      // Sous l'en-tête, à la position horizontale actuelle, qui ne change pas.
      await scrollToBox({
        x: followsParentScroll.value ? 0 : scrollLeft.value,
        y: headerSize.value + layout.value.start(index),
        width: 1,
        height: layout.value.size(index),
        scrollMarginTop: headerSize.value + (followsParentScroll.value ? actualTopOffset.value : 0)
      }, options);
    };

    // Le haut de la grille est visible, et elle n'a pas défilé : sa première ligne est à l'écran.
    const isAtTop = (): boolean => top.value >= viewportTop.value - 1 && scrollTop.value <= 0;

    // Une ligne pas encore reçue n'a pas d'item à donner.
    const onClickRow = (item: unknown, event: MouseEvent): void => {
      if (item != null) {
        emit("click:row", item, event);
      }
    };

    const onAuxclickRow = (item: unknown, event: MouseEvent): void => {
      if (item != null) {
        emit("auxclick:row", item, event);
      }
    };

    // Après le rendu : la barre est affichée ou masquée, et mesurable. Avant l'affichage quand même :
    // Vue enchaîne le rendu du décalage dans le même passage.
    watch([top, viewportTop, viewportBottom, totalHeight, horizontalOverflow, actualTopOffset], syncStage, { flush: "post" });

    // Les deux bornes sont comparées : un défilement de quelques pixels, qui rend les mêmes lignes, ne lève rien.
    watch([() => renderedRange.value.first, () => renderedRange.value.end], ([first, end]) => emit("update:range", { first, end }));

    return {
      props,
      root,
      container,
      scrollbar,
      anchor,
      anchorBox,
      anchorStyle,
      classes,
      rootHeight,
      scrollerHeight,
      followsParentScroll,
      scrollerScrollOutside,
      anchorInRoot,
      anchorInStage,
      stageVars,
      horizontalOverflow,
      renderedItems,
      rowStyles,
      rowAria,
      ariaRowCount,
      headerAria,
      headerClasses,
      cellClasses,
      containerStyle,
      refresh,
      onScroll,
      onStageScroll,
      onScrollbarScroll,
      onClickRow,
      onAuxclickRow,
      scrollToIndex,
      isAtTop
    };
  }
});
</script>