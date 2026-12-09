<template>
  <FSDataTable
    defaultMode="iterator"
    :singleSelect="props.singleSelect"
    :selectable="props.selectable"
    :tableCode="props.tableCode"
    :loading="fetchingModels"
    :items="models"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  >
    <template
      v-for="(_, name) in $slots"
      v-slot:[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData"
      />
    </template>
    <template
      #header.imageId-title
    >
      <FSIcon>
        mdi-panorama-variant-outline
      </FSIcon>
    </template>
    <template
      #header.connectable-title
    >
      <FSIcon>
        mdi-wifi
      </FSIcon>
    </template>
    <template
      #item.imageId="{ item }"
    >
      <FSImage
        v-if="item.imageId"
        height="32px"
        width="32px"
        :imageId="item.imageId"
        :thumbnail="true"
      />
    </template>
    <template
      #item.icon="{ item }"
    >
      <FSIcon >
        {{ item.icon }}
      </FSIcon>
    </template>
    <template
      #item.connectable="{ item }"
    >
      <FSIconCheck
        :value="item.connectable"
      />
    </template>
    <template
      #item.tile="{ index, item, toggleSelect }"
    >
      <FSModelTileUI
        :key="index"
        :to="props.itemTo && props.itemTo(item)"
        :selectable="props.selectable"
        :singleSelect="props.singleSelect"
        :imageId="item.imageId"
        :label="item.label"
        :modelValue="isSelected(item.id)"
        @update:modelValue="toggleSelect(item)"
        v-bind="item"
      />
    </template>
  </FSDataTable>
</template>

<script lang="ts">
import _ from "lodash";
import type { RouteLocationRaw } from "vue-router";
import { defineComponent, type PropType, watch } from "vue";

import {ColorEnum} from "@dative-gpi/foundation-shared-components/models";

import { useModels } from "@dative-gpi/foundation-core-services/composables";
import type { ModelFilters, ModelInfos } from "@dative-gpi/foundation-core-domain/models";

import FSDataTable from "../FSDataTable.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSImage from "@dative-gpi/foundation-shared-components/components/FSImage.vue";
import FSIconCheck from "@dative-gpi/foundation-shared-components/components/FSIconCheck.vue";
import FSModelTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSModelTileUI.vue";

export default defineComponent({
  name: "FSBaseModelsList",
  components: {
    FSModelTileUI,
    FSDataTable,
    FSIconCheck,
    FSImage,
    FSIcon,
  },
  props: {
    tableCode: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    modelsFilters: {
      type: Object as PropType<ModelFilters | null>,
      required: false,
      default: null
    },
    itemTo: {
      type: Function as PropType<(item: ModelInfos) => RouteLocationRaw>,
      required: false
    },
    selectable: {
      type: Boolean,
      required: false,
      default: true
    },
    singleSelect: {
      type: Boolean,
      required: false,
      default: false
    },
    modelValue: {
      type: Array as PropType<string[]>,
      default: () => [],
      required: false
    }
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { getMany: fetchModels, fetching: fetchingModels, entities: models } = useModels();

    const isSelected = (id: string): boolean => {
      return props.modelValue.includes(id);
    };

    watch(() => props.modelsFilters, (next, previous) => {
      if ((!next && !previous) || !_.isEqual(next, previous)) {
        fetchModels(props.modelsFilters);
      }
    }, { immediate: true });

    return {
      props,
      fetchingModels,
      ColorEnum,
      models,
      isSelected
    };
  }
});
</script>