<template>
  <FSMenu
    location="bottom end"
    scrollStrategy="reposition"
    :closeOnContentClick="false"
    v-model="expanded"
  >
    <template
      #activator="{ props: menuProps }"
    >
      <FSButton
        padding="3px"
        variant="full"
        :color="buttonColor"
        :aria-label="countLabel"
        v-bind="menuProps"
      >
        <template
          #prepend
        >
          <FSBadge
            :content="count"
          >
            <FSIcon
              size="l"
              variant="dark"
              :color="ColorEnum.Dark"
            >
              mdi-eye-off-outline
            </FSIcon>
          </FSBadge>
        </template>
      </FSButton>
    </template>
    <FSCol
      class="fs-table-menu fs-table-menu--narrow"
      gap="8px"
      role="dialog"
      :aria-label="$tr('data-table.hidden-columns-title', 'Hidden columns')"
      :style="tableStyles"
    >
      <FSText
        font="text-button"
        variant="dark"
      >
        {{ $tr("data-table.hidden-columns-title", "Hidden columns") }}
      </FSText>
      <FSFadeOut
        maxHeight="320px"
        :scrollOutside="false"
      >
        <FSTableMenuItem
          v-for="column in props.columns"
          :key="column.key"
          icon="mdi-eye-off-outline"
          :label="column.title"
          :hint="$tr('data-table.show-column', 'Show')"
          @click="$emit('show', [column.key])"
        />
      </FSFadeOut>
      <FSDivider />
      <FSTableMenuItem
        icon="mdi-eye-outline"
        :label="$tr('data-table.show-all-columns', 'Show all')"
        :color="ColorEnum.Primary"
        @click="onShowAll"
      />
    </FSCol>
  </FSMenu>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { ColorEnum, type ColorBase } from "@dative-gpi/foundation-shared-components/models";
import { useColors, useTableStyles, type HiddenColumn } from "@dative-gpi/foundation-shared-components/composables";

import FSTableMenuItem from "@dative-gpi/foundation-shared-components/components/lists/FSTableMenuItem.vue";
import FSDivider from "@dative-gpi/foundation-shared-components/components/FSDivider.vue";
import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSBadge from "@dative-gpi/foundation-shared-components/components/FSBadge.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";

// Au bout de l'en-tête d'une table, quand des colonnes sont masquées : un œil barré, avec leur nombre, ouvre leur liste. Un
// clic sur l'une la réaffiche à sa place ; « Show all » les réaffiche toutes.
export default defineComponent({
  name: "FSTableHiddenColumns",
  components: {
    FSTableMenuItem,
    FSDivider,
    FSFadeOut,
    FSButton,
    FSBadge,
    FSIcon,
    FSMenu,
    FSText,
    FSCol
  },
  props: {
    columns: {
      type: Array as PropType<HiddenColumn[]>,
      required: true
    }
  },
  // `show` : les colonnes à réafficher, par leur clé.
  emits: {
    "show": (keys: string[]) => Array.isArray(keys)
  },
  setup(props, { emit }) {
    const { $tr } = useTranslationsProvider();
    const { tableStyles } = useTableStyles();
    const { getColors } = useColors();

    const lights = getColors(ColorEnum.Light);

    const expanded = ref(false);

    const count = computed((): string => props.columns.length.toString());

    const countLabel = computed((): string => $tr("data-table.hidden-columns", "{0} hidden column(s)", count.value));

    // Sur fond gris quand le menu est ouvert, comme les autres boutons de l'en-tête.
    const buttonColor = computed((): ColorBase => expanded.value ? lights.dark : ColorEnum.Background);

    const onShowAll = (): void => {
      emit("show", props.columns.map(column => column.key));
    };

    return {
      props,
      ColorEnum,
      tableStyles,
      expanded,
      count,
      countLabel,
      buttonColor,
      onShowAll
    };
  }
});
</script>
