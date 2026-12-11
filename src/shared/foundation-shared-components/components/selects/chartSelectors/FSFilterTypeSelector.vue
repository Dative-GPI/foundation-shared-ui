<template>
  <FSAutocompleteField
    :label="props.label ?? $tr('ui.common.filter-type','Filter type')"
    :toggleSet="true"
    :items="filterTypeItems"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  />
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import {FilterType} from "@dative-gpi/foundation-shared-domain/enums";

import { getEnumEntries } from "@dative-gpi/foundation-shared-domain/tools";
import { filterTypeLabel } from "@dative-gpi/foundation-shared-components/tools";

import FSAutocompleteField from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteField.vue";

export default defineComponent({
  name: "FSFilterTypeSelector",
  components: {
    FSAutocompleteField
  },
  props: {
    modelValue: {
      type: Number as PropType<FilterType>,
      required: false,
      default : FilterType.None
    },
    label: {
      type: String,
      required: false
    }
  },
  emits: ["update:modelValue"],
  setup(props) {

    const filterTypeItems = computed(()=>{
      return getEnumEntries(FilterType).filter(f=>f.value !== FilterType.None).map((f)=>{
        return {
          id: f.value,
          label: filterTypeLabel(f.value)
        }
      })
    });

    return {
      props,
      filterTypeItems
    }
  }
})
</script>
