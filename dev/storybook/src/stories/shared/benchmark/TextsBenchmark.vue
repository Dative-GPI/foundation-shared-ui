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
      <FSText>
        {{ result }}
      </FSText>
    </FSRow>
    <div
      data-benchmark-root
      style="width: 240px"
    >
      <template
        v-if="mounted"
      >
        <component
          v-for="(itemProps, index) in items"
          :is="props.component"
          :key="index"
          v-bind="itemProps"
        />
      </template>
    </div>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, nextTick, onMounted, onUnmounted, ref, type PropType } from "vue";

import FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

// Image suivante peinte : requestAnimationFrame passe avant la peinture, le setTimeout qui suit, après.
const afterPaint = () => new Promise<void>(resolve => requestAnimationFrame(() => setTimeout(resolve)));

export default defineComponent({
  name: "TextsBenchmark",
  components: {
    FSButton,
    FSCol,
    FSRow,
    FSSpan,
    FSText,
    FSTextField
  },
  props: {
    component: {
      type: String as PropType<"FSText" | "FSSpan" | "FSTextField">,
      required: true
    },
    count: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const mounted = ref(false);
    const result = ref("");

    // Les props de chaque composant monté : un libellé, et une valeur pour FSTextField.
    const items = computed((): Record<string, string>[] => Array.from({ length: props.count }, (_, index): Record<string, string> => props.component === "FSTextField"
      ? { label: `Field ${index + 1}`, modelValue: `Value ${index + 1}` }
      : { label: `Text ${index + 1}` }));

    // Monte `count` composants d'un coup. scriptMs : jusqu'à la fin du rendu de Vue ; styleLayoutMs : le calcul du style
    // et la mise en page qu'impose la lecture de offsetHeight ; firstPaintMs : du début jusqu'à l'image suivante ;
    // setProperty : les variables CSS écrites une à une (Vue écrit ainsi chaque variable d'un :style).
    const mount = async () => {
      mounted.value = false;
      await nextTick();
      await afterPaint();
      const original = CSSStyleDeclaration.prototype.setProperty;
      let setProperty = 0;
      CSSStyleDeclaration.prototype.setProperty = function (this: CSSStyleDeclaration, ...args: Parameters<typeof original>) {
        setProperty++;
        return original.apply(this, args);
      };
      const start = performance.now();
      mounted.value = true;
      await nextTick();
      const rendered = performance.now();
      void document.body.offsetHeight;
      const laidOut = performance.now();
      CSSStyleDeclaration.prototype.setProperty = original;
      await afterPaint();
      const painted = performance.now();
      const measure = { scriptMs: rendered - start, styleLayoutMs: laidOut - rendered, firstPaintMs: painted - start, setProperty };
      result.value = `${props.count} ${props.component}: script ${measure.scriptMs.toFixed(1)} ms, style and layout ${measure.styleLayoutMs.toFixed(1)} ms, first paint ${measure.firstPaintMs.toFixed(1)} ms, ${setProperty} setProperty`;
      return measure;
    };

    onMounted(() => {
      Object.assign(window, { textsBenchmark: { mount } });
    });

    onUnmounted(() => {
      Reflect.deleteProperty(window, "textsBenchmark");
    });

    return {
      props,
      mounted,
      result,
      items,
      mount
    };
  }
});
</script>
