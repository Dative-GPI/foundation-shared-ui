<template>
  <FSLoadTile
    v-if="getting"
    :selectable="$props.selectable"
    :modelValue="$props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
  <FSDashboardShallowTileUI
    v-else-if="entity"
    :icon="entity.icon"
    :code="entity.code"
    :label="entity.label"
    :imageId="entity.imageId"
    :selectable="$props.selectable"
    :bottomColor="entity.colors"
    :modelValue="$props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  />
</template>

<script lang="ts">
import { defineComponent, onMounted, watch } from "vue";

import { useDashboardShallow } from "@dative-gpi/foundation-core-services/composables";

import FSDashboardShallowTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDashboardShallowTileUI.vue";
import FSLoadTile from "@dative-gpi/foundation-shared-components/components/tiles/FSLoadTile.vue";

export default defineComponent({
  name: "FSDashboardShallowTile",
  components: {
    FSDashboardShallowTileUI,
    FSLoadTile
  },
  props: {
    dashboardShallowId: {
      type: String,
      required: true
    },
    modelValue: {
      type: Boolean,
      required: false,
      default: false
    },
    selectable: {
      type: Boolean,
      required: false,
      default: true
    }
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { get, getting, entity } = useDashboardShallow();

    onMounted(() => {
      get(props.dashboardShallowId);
    });

    watch(() => props.dashboardShallowId, () => {
      get(props.dashboardShallowId);
    });

    return {
      getting,
      entity
    };
  }
});
</script>