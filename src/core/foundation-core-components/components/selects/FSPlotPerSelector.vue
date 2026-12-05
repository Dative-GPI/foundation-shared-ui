<template>
  <FSRow
    v-bind="$attrs"
  >
    <FSAutocompleteField
      v-if="props.showSelector"
      :hideHeader="props.hideHeader"
      :clearable="props.clearable"
      :label="props.label ?? $tr('ui.common.plot-per','Plot per')"
      :items="plotPerItems"
      v-bind="props.plotPerSelectorProps"
      :modelValue="plotPer"
      @update:modelValue="onUpdatePlotPer"
    />
    <FSAutocompleteGrouping
      v-if="plotPer === PlotPer.Grouping && showGroupingAutocomplete"
      :hideHeader="props.hideHeader"
      :clearable="props.clearable"
      :toggleSetDisabled="true"
      v-bind="props.groupingAutocompleteProps"
      :modelValue="groupingId"
      @update:modelValue="onUpdateGroupingId"
    />
  </FSRow>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

import { getEnumEntries } from "@dative-gpi/foundation-shared-domain/tools";
import { plotPerLabel } from "@dative-gpi/foundation-shared-components/tools";

import FSAutocompleteField from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteField.vue";
import FSAutocompleteGrouping from "@dative-gpi/foundation-core-components/components/autocompletes/FSAutocompleteGrouping.vue";

export default defineComponent({
  name: "FSPlotPerSelector",
  components: {
    FSAutocompleteField,
    FSAutocompleteGrouping
  },
  props: {
    modelValue: {
      type: Object as PropType<{ plotPer: PlotPer, groupingId: string | null }>,
      required: false,
      default: () => ({ plotPer: PlotPer.None, groupingId: null })
    },
    allowedPlotPers: {
      type: Array as PropType<PlotPer[]>,
      required: false,
      default: null
    },
    plotPerSelectorProps: {
      type: Object as PropType<Record<string, any>>,
      required: false,
      default: () => ({})
    },
    groupingAutocompleteProps: {
      type: Object as PropType<Record<string, any>>,
      required: false,
      default: () => ({})
    },
    label: {
      type: String,
      required: false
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
    showSelector: {
      type: Boolean,
      required: false,
      default: true
    },
    showGroupingAutocomplete: {
      type: Boolean,
      required: false,
      default: true
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    
    const plotPerItems = computed(()=>{
      if (props.allowedPlotPers != null) {
        return props.allowedPlotPers.map((f)=>{
          return {
            id: f,
            label: plotPerLabel(f)
          }
        })
      }
      return getEnumEntries(PlotPer).filter(f=>f.value !== PlotPer.None).map((f)=>{
        return {
          id: f.value,
          label: plotPerLabel(f.value)
        }
      });
    });

    // Le mode et le groupement se lisent dans la valeur : « par groupement » sans groupement est une valeur à part
    // entière (un modèle de tableau de bord dont le groupement est choisi ensuite), le composant n'a rien à garder.
    const plotPer = computed((): PlotPer => props.modelValue?.plotPer ?? plotPerItems.value[0].id);
    const groupingId = computed((): string | null => props.modelValue?.groupingId ?? null);

    const onUpdatePlotPer = (value: PlotPer): void => {
      emit("update:modelValue", { plotPer: value, groupingId: groupingId.value });
    };

    const onUpdateGroupingId = (value: string | null): void => {
      emit("update:modelValue", { plotPer: plotPer.value, groupingId: value });
    };

    return {
      props,
      groupingId,
      plotPer,
      onUpdateGroupingId,
      onUpdatePlotPer,
      plotPerItems,
      PlotPer
    }
  }
})
</script>
