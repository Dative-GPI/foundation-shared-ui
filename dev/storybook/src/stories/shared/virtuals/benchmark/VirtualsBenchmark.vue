<template>
  <FSCol
    gap="16px"
  >
    <FSRow
      align="center-left"
    >
      <FSButton
        label="Mount"
        @click="mount"
      />
      <FSButton
        label="Insert first"
        @click="insertFirst"
      />
      <FSButton
        label="Reload data"
        @click="reload"
      />
      <FSText>
        {{ result }}
      </FSText>
    </FSRow>
    <div
      ref="root"
      data-benchmark-root
      :style="rootStyle"
    >
      <template
        v-if="mounted"
      >
        <BenchmarkList
          v-if="props.kind === 'list'"
          :implementation="props.implementation"
          :items="items"
          :pageMode="props.pageMode"
          :variable="props.variable"
        />
        <BenchmarkGrid
          v-else-if="props.kind === 'grid'"
          :implementation="props.implementation"
          :items="items"
          :pageMode="props.pageMode"
        />
        <BenchmarkTable
          v-else-if="props.kind === 'table'"
          :implementation="props.implementation"
          :items="items"
        />
        <BenchmarkWrap
          v-else
          :implementation="props.implementation"
          :items="items"
        />
      </template>
    </div>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, nextTick, onMounted, onUnmounted, ref, type PropType } from "vue";

import "vue-virtual-scroller/index.css";

import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

import { benchmarkItems, type BenchmarkImplementation, type BenchmarkItem, type BenchmarkKind } from "./benchmarkData";
import BenchmarkList from "./BenchmarkList.vue";
import BenchmarkGrid from "./BenchmarkGrid.vue";
import BenchmarkWrap from "./BenchmarkWrap.vue";
import BenchmarkTable from "./BenchmarkTable.vue";

// Une cellule rendue : le contenu de nos variantes, une cellule de FSVirtualGrid ou d'un tableau Vuetify.
const CELL_SELECTOR = "[data-benchmark-cell], .fs-virtual-grid__cell, td";

// Après la peinture de l'image suivante : rAF, puis une tâche (MessageChannel) qui passe après le rendu,
// donc après les rAF et les ResizeObserver qu'une bibliothèque aurait programmés pendant cette image.
const afterPaint = (): Promise<number> => new Promise(resolve => requestAnimationFrame(time => {
  const channel = new MessageChannel();
  channel.port1.onmessage = () => resolve(time);
  channel.port2.postMessage(null);
}));

export default defineComponent({
  name: "VirtualsBenchmark",
  components: {
    BenchmarkList,
    BenchmarkGrid,
    BenchmarkWrap,
    BenchmarkTable,
    FSButton,
    FSText,
    FSCol,
    FSRow
  },
  props: {
    kind: {
      type: String as PropType<BenchmarkKind>,
      required: true
    },
    implementation: {
      type: String as PropType<BenchmarkImplementation>,
      required: true
    },
    count: {
      type: Number,
      required: true
    },
    pageMode: {
      type: Boolean,
      required: false,
      default: false
    },
    variable: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  setup(props) {
    const root = ref<HTMLElement | null>(null);
    const mounted = ref(false);
    const items = ref<BenchmarkItem[]>([]);
    const generation = ref(0);
    const result = ref("");

    // Une grille et une table ont des colonnes : chaque item a un champ par colonne.
    const withColumns = computed((): boolean => props.kind === "grid" || props.kind === "table");

    // Toute la largeur : le FSCol parent aligne ses enfants à gauche, et une liste en positions absolues n'a pas de largeur propre.
    const rootStyle = { width: "100%" };

    // L'élément qui défile : la liste elle-même dans un conteneur, la page sinon. Cherché une fois (parcourir le DOM
    // d'un rendu complet à chaque image fausserait la mesure), puis gardé tant que la liste reste montée.
    let scrollElement: HTMLElement | null = null;
    const scroller = (): HTMLElement => {
      if (scrollElement && scrollElement.isConnected) {
        return scrollElement;
      }
      if (root.value && !props.pageMode) {
        const candidates = [root.value, ...root.value.querySelectorAll<HTMLElement>("*")];
        const own = candidates.find(element => {
          const overflow = getComputedStyle(element).overflowY;
          return (overflow === "auto" || overflow === "scroll") && element.scrollHeight > element.clientHeight + 1;
        });
        if (own) {
          scrollElement = own;
          return own;
        }
      }
      return document.scrollingElement as HTMLElement;
    };

    // Trois lignes sondées dans la partie visible de la liste, sous l'en-tête éventuel. Une ligne est vide si aucun de
    // ses points (quatre abscisses, deux ordonnées : l'espace entre deux tuiles n'est pas un trou) ne touche une cellule.
    const probes = (): { total: number; blank: number } => {
      if (!root.value) {
        return { total: 0, blank: 0 };
      }
      const element = scroller();
      const area = element === document.scrollingElement ? { top: 0, bottom: window.innerHeight } : element.getBoundingClientRect();
      const rect = root.value.getBoundingClientRect();
      const top = Math.max(area.top, rect.top);
      const bottom = Math.min(area.bottom, rect.bottom);
      const width = Math.min(rect.width, window.innerWidth - rect.left);
      const xs = [rect.left + 20, rect.left + width * 0.3, rect.left + width * 0.5, rect.left + width * 0.7];
      let blank = 0;
      for (const ratio of [0.3, 0.55, 0.8]) {
        const y = top + (bottom - top) * ratio;
        const filled = [y - 6, y + 6].some(probeY => xs.some(x => {
          const hit = document.elementFromPoint(x, probeY);
          return !!hit && !!hit.closest(CELL_SELECTOR) && root.value!.contains(hit);
        }));
        if (!filled) {
          blank++;
        }
      }
      return { total: 3, blank };
    };

    // Temps jusqu'à la première image où la partie visible est remplie (60 images au plus).
    const measure = async (change: () => void): Promise<number | null> => {
      const start = performance.now();
      change();
      await nextTick();
      for (let index = 0; index < 60; index++) {
        await afterPaint();
        if (root.value?.querySelector("[data-benchmark-unsupported]")) {
          return null;
        }
        if (probes().blank === 0) {
          return performance.now() - start;
        }
      }
      return -1;
    };

    const show = (label: string, ms: number | null) => {
      result.value = ms == null ? `${label}: not supported` : `${label}: ${ms.toFixed(1)} ms, ${root.value?.querySelectorAll("*").length ?? 0} DOM nodes`;
      return ms;
    };

    const mount = async () => {
      const data = benchmarkItems(props.count, 0, withColumns.value);
      return show("Mount", await measure(() => {
        items.value = data;
        mounted.value = true;
      }));
    };

    const insertFirst = async () => {
      const item = { ...benchmarkItems(1, 0, withColumns.value)[0], id: `new-${performance.now()}`, label: "New item" };
      return show("Insert first", await measure(() => {
        items.value = [item, ...items.value];
      }));
    };

    const reload = async () => {
      generation.value++;
      const data = benchmarkItems(props.count, generation.value, withColumns.value);
      return show("Reload", await measure(() => {
        items.value = data;
      }));
    };

    // La sonde (elementFromPoint) ignore les éléments sans pointer-events : virtua les coupe pendant le défilement.
    // Sans ce style, ses cellules seraient comptées absentes alors qu'elles sont peintes.
    const probeStyle = document.createElement("style");
    probeStyle.textContent = "[data-benchmark-root] * { pointer-events: auto !important; }";

    onMounted(() => {
      document.head.appendChild(probeStyle);
      Object.assign(window, { virtualsBenchmark: { mount, insertFirst, reload, scroller, probes, afterPaint, root: () => root.value } });
    });

    onUnmounted(() => {
      probeStyle.remove();
      Reflect.deleteProperty(window, "virtualsBenchmark");
    });

    return {
      props,
      root,
      rootStyle,
      mounted,
      items,
      result,
      mount,
      insertFirst,
      reload
    };
  }
});
</script>
