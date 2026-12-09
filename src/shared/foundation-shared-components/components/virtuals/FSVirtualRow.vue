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

import { sizeToVar, varToSize } from "@dative-gpi/foundation-shared-components/utils";
import { useElementPosition } from "@dative-gpi/foundation-shared-components/composables";
  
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
      type: Array as PropType<{
        width: number;
        [key: string]: unknown
      }[]>,
      required: true
    },
    itemKey: {
      type: String,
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

    const visibleWindow = computed(() => {
      const absLeft = viewportLeft.value - props.bufferWidth;
      const absRight = viewportRight.value + props.bufferWidth;
      return { absLeft, absRight };
    });

    // calcul des positions X de chaque item
    const computedItems = computed(() => {
      if (!props.items.length) {
        return [];
      }

      const result = [];
      let currentX = 0;

      for (let index = 0; index < props.items.length; index++) {
        const item = props.items[index];
        result.push({
          key: props.itemKey in item ? item[props.itemKey] as string : index,
          x: currentX,
          y: 0,
          width: item.width,
          height: "100%",
          item: item
        });
        currentX += item.width + varToSize(props.gap);
      }

      return result;
    });

    // filtre ce qui est dans le buffer horizontal
    const renderedItems = computed(() => {
      const { absLeft, absRight } = visibleWindow.value;
      return computedItems.value.filter(item => {
        // Position absolue de l'item dans le viewport
        // item.x = position relative dans le container
        // scrollLeft.value = scroll interne (0 si pas de scroll)
        const itemLeft = left.value + item.x - scrollLeft.value;
        const itemRight = itemLeft + item.width;
        // L'item est visible s'il intersecte la fenêtre visible
        return itemRight > absLeft && itemLeft < absRight;
      });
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

    return {
      props,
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