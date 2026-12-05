<template>
  <FSRow
    align="bottom-left"
    v-bind="rootAttrs($attrs)"
  >
    <FSAutocompleteField
      :label="props.label ?? $tr('ui.common.plot-per', 'Plot per')"
      :hideHeader="props.hideHeader"
      :clearable="props.clearable"
      :items="plotPerItems"
      :modelValue="props.modelValue"
      @update:modelValue="$emit('update:modelValue', $event)"
      v-bind="innerAttrs($attrs)"
    />
    <slot
      :plotPer="props.modelValue"
    />
  </FSRow>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";
import { getEnumEntries } from "@dative-gpi/foundation-shared-domain/tools";

import { innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";
import { plotPerLabel } from "@dative-gpi/foundation-shared-components/tools";

import FSAutocompleteField from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteField.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

// Le choix du mode seul ; le slot reçoit le mode choisi, pour ajouter ce qui en dépend (le groupement de
// « Personalized », voir FSPlotPerField).
export default defineComponent({
  name: "FSSelectPlotPer",
  components: {
    FSAutocompleteField,
    FSRow
  },
  inheritAttrs: false,
  props: {
    modelValue: {
      type: Number as PropType<PlotPer | null>,
      required: false,
      default: null
    },
    allowedPlotPers: {
      type: Array as PropType<PlotPer[] | null>,
      required: false,
      default: null
    },
    label: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    hideHeader: {
      type: Boolean,
      required: false,
      default: false
    },
    clearable: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: {
    "update:modelValue": (value: PlotPer | null) => value === null || typeof value === "number"
  },
  setup(props) {
    const plotPerItems = computed((): { id: PlotPer, label: string }[] =>
      (props.allowedPlotPers ?? getEnumEntries(PlotPer).map(e => e.value).filter(p => p !== PlotPer.None))
        .map(plotPer => ({ id: plotPer, label: plotPerLabel(plotPer) }))
    );

    return {
      props,
      plotPerItems,
      innerAttrs,
      rootAttrs
    };
  }
});
</script>
