<template>
  <FSSelectPlotPer
    v-if="!props.hidePlotPer"
    :label="props.label"
    :hideHeader="props.hideHeader"
    :clearable="props.clearable"
    :allowedPlotPers="props.allowedPlotPers"
    :modelValue="actualParts.plotPer"
    @update:modelValue="update({ plotPer: $event })"
  >
    <FSAutocompleteGrouping
      v-if="actualParts.plotPer === PlotPer.Grouping"
      :hideHeader="props.hideHeader"
      :clearable="props.clearable"
      :toggleSetDisabled="true"
      :modelValue="actualParts.groupingId"
      @update:modelValue="update({ groupingId: $event })"
    />
  </FSSelectPlotPer>
  <FSAutocompleteGrouping
    v-else-if="actualParts.plotPer === PlotPer.Grouping"
    :hideHeader="props.hideHeader"
    :clearable="props.clearable"
    :toggleSetDisabled="true"
    :modelValue="actualParts.groupingId"
    @update:modelValue="update({ groupingId: $event })"
  />
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

import { useCompositeValue } from "@dative-gpi/foundation-shared-components/composables";

import FSSelectPlotPer from "@dative-gpi/foundation-shared-components/components/selects/FSSelectPlotPer.vue";
import FSAutocompleteGrouping from "@dative-gpi/foundation-core-components/components/autocompletes/FSAutocompleteGrouping.vue";

interface PlotPerValue {
  plotPer: PlotPer;
  // Le groupement de « Personalized » (`PlotPer.Grouping`), `null` pour les autres modes.
  groupingId: string | null;
}

export default defineComponent({
  name: "FSPlotPerField",
  components: {
    FSAutocompleteGrouping,
    FSSelectPlotPer
  },
  props: {
    modelValue: {
      type: Object as PropType<PlotPerValue | null>,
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
    },
    // Le mode est imposé par la valeur, seul le groupement se choisit (« Show only grouping selector » d'une variable
    // de tableau de bord).
    hidePlotPer: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: {
    "update:modelValue": (value: PlotPerValue | null) => value === null || typeof value === "object"
  },
  setup(props, { emit }) {
    // Champ composé (mode + groupement) : « Personalized » sans groupement, ou pas de mode, donne `null` ; le mode
    // choisi reste affiché.
    const { actualParts, update } = useCompositeValue<PlotPerValue, { plotPer: PlotPer | null, groupingId: string | null }>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ plotPer: value?.plotPer ?? null, groupingId: value?.groupingId ?? null }),
      toValue: (parts) => {
        if (parts.plotPer == null || (parts.plotPer === PlotPer.Grouping && parts.groupingId == null)) {
          return null;
        }
        return { plotPer: parts.plotPer, groupingId: parts.plotPer === PlotPer.Grouping ? parts.groupingId : null };
      },
      emit: (value) => emit("update:modelValue", value)
    });

    return {
      props,
      actualParts,
      update,
      PlotPer
    };
  }
});
</script>
