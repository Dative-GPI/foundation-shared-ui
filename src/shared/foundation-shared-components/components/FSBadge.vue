<template>
  <v-badge
    v-if="isShown"
    :content="badgeContent"
    :dot="props.dot"
    :color="props.color"
    :bordered="true"
  >
    <template
      v-slot:default
    >
      <slot />
    </template>
  </v-badge>
  <slot
    v-else
    name="default"
  />
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { type ColorBase, ColorEnum } from "@dative-gpi/foundation-shared-components/models";

// Un badge au coin haut droit de son contenu : un texte (`content`, un nombre d'alertes), ou un point seul (`dot`), qui
// signale que quelque chose s'applique (une colonne triée ou filtrée). Sans l'un ni l'autre, le contenu seul.
export default defineComponent({
  name: "FSBadge",
  props: {
    content: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    dot: {
      type: Boolean,
      required: false,
      default: false
    },
    color: {
      type: String as PropType<ColorBase>,
      required: false,
      default: ColorEnum.Primary
    }
  },
  setup(props) {
    const isShown = computed((): boolean => props.dot || !!props.content);

    // Vuetify attend `undefined` pour un badge sans texte.
    const badgeContent = computed(() => props.content ?? undefined);

    return {
      props,
      isShown,
      badgeContent
    };
  }
});
</script>
