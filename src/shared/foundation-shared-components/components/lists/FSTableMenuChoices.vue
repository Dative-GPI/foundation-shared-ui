<template>
  <FSCol
    gap="8px"
  >
    <FSText
      font="text-overline"
      variant="soft"
    >
      {{ props.title }}
    </FSText>
    <!--
      Désactivé, un choix n'est plus un bouton. `clickable` ne sert qu'à griser son texte : FSCard grise celui d'une carte
      cliquable désactivée.
    -->
    <FSCard
      v-for="choice in shownChoices"
      :key="choice.key"
      role="menuitemradio"
      padding="6px 8px"
      width="100%"
      :variant="choice.variant"
      :color="ColorEnum.Light"
      :border="false"
      :clickable="true"
      :disabled="props.disabled"
      :aria-checked="choice.isActive"
      :aria-disabled="props.disabled"
      @click="$emit('select', choice.key)"
    >
      <FSRow
        align="center-left"
        :wrap="false"
      >
        <FSIcon
          variant="dark"
          :class="choice.markClasses"
          :color="ColorEnum.Dark"
        >
          mdi-check
        </FSIcon>
        <FSText
          variant="dark"
        >
          {{ choice.title }}
        </FSText>
      </FSRow>
    </FSCard>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

/** Un choix d'un menu de la table : sa clé, son titre, et s'il est coché. */
export interface TableMenuChoice {
  key: string;
  title: string;
  isActive: boolean;
}

// Un groupe de choix d'un menu de la table (maquette « Sort menu ») : son titre, puis les choix, celui qui est coché sur
// fond gris avec sa marque devant lui ; les autres gardent la place de la marque, pour rester alignés.
export default defineComponent({
  name: "FSTableMenuChoices",
  components: {
    FSCard,
    FSIcon,
    FSText,
    FSCol,
    FSRow
  },
  props: {
    title: {
      type: String,
      required: true
    },
    choices: {
      type: Array as PropType<TableMenuChoice[]>,
      required: true
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: {
    "select": (key: string) => typeof key === "string"
  },
  setup(props) {
    const shownChoices = computed(() => props.choices.map(choice => ({
      ...choice,
      variant: choice.isActive ? "full" as const : "background" as const,
      markClasses: choice.isActive ? ["fs-table-menu__mark", "fs-table-menu__mark--checked"] : ["fs-table-menu__mark"]
    })));

    return {
      props,
      ColorEnum,
      shownChoices
    };
  }
});
</script>
