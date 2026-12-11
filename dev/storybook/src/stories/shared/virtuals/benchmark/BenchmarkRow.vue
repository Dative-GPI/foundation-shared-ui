<template>
  <!-- Le même contenu pour chaque bibliothèque : une carte avec une icône et un texte, comme une liste d'application. -->
  <div
    data-benchmark-cell
    :style="style"
  >
    <FSCard
      height="100%"
      width="100%"
      padding="0 12px"
      variant="standard"
    >
      <FSRow
        align="center-left"
        height="fill"
      >
        <FSIcon>
          mdi-home
        </FSIcon>
        <FSText>
          {{ props.label }}
        </FSText>
      </FSRow>
    </FSCard>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from "vue";

import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";

export default defineComponent({
  name: "BenchmarkRow",
  components: {
    FSCard,
    FSIcon,
    FSRow,
    FSText
  },
  props: {
    label: {
      type: String,
      required: true
    },
    height: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const style = computed(() => ({ height: `${props.height}px`, width: "100%", boxSizing: "border-box" as const }));

    return {
      props,
      style
    };
  }
});
</script>
