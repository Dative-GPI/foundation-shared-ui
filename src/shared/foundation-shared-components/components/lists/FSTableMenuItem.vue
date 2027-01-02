<template>
  <FSCard
    class="fs-table-menu__item"
    padding="6px 8px"
    width="100%"
    :color="ColorEnum.Light"
    :border="false"
    @click="$emit('click', $event)"
  >
    <FSRow
      align="center-left"
      gap="12px"
      :wrap="false"
    >
      <FSIcon
        :variant="textVariant"
        :color="props.color"
      >
        {{ props.icon }}
      </FSIcon>
      <FSText
        :variant="textVariant"
        :color="props.color"
      >
        {{ props.label }}
      </FSText>
      <FSText
        v-if="props.hint"
        class="fs-table-menu__hint"
        font="text-overline"
        :color="ColorEnum.Primary"
      >
        {{ props.hint }}
      </FSText>
    </FSRow>
  </FSCard>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { ColorEnum, type ColorBase } from "@dative-gpi/foundation-shared-components/models";

import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

// Une action d'un menu de la table (« Hide column ») : son icône, son nom, et au survol, au bout de la ligne, ce qu'elle fait
// quand le nom ne le dit pas (`hint`).
export default defineComponent({
  name: "FSTableMenuItem",
  components: {
    FSCard,
    FSIcon,
    FSText,
    FSRow
  },
  props: {
    icon: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    hint: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Dark
    }
  },
  emits: {
    "click": (event: MouseEvent) => event instanceof MouseEvent
  },
  setup(props) {
    // Le texte des menus est de la teinte la plus foncée de `Dark` ; une couleur garde la sienne.
    const textVariant = computed((): "dark" | "base" => props.color === ColorEnum.Dark ? "dark" : "base");

    return {
      props,
      ColorEnum,
      textVariant
    };
  }
});
</script>
