<template>
  <FSLoadTile
    v-if="getting"
    :selectable="$props.selectable"
    :modelValue="$props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
  <FSDashboardOrganisationTypeTileUI
    v-else-if="entity"
    :code="entity.code"
    :icon="entity.icon"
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

import { useDashboardOrganisationType } from "@dative-gpi/foundation-core-services/composables";

import FSDashboardOrganisationTypeTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDashboardOrganisationTypeTileUI.vue";
import FSLoadTile from "@dative-gpi/foundation-shared-components/components/tiles/FSLoadTile.vue";

export default defineComponent({
  name: "FSDashboardOrganisationTypeTile",
  components: {
    FSDashboardOrganisationTypeTileUI,
    FSLoadTile
  },
  props: {
    dashboardOrganisationTypeId: {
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
    const { get, getting, entity } = useDashboardOrganisationType();

    onMounted(() => {
      get(props.dashboardOrganisationTypeId);
    });

    watch(() => props.dashboardOrganisationTypeId, () => {
      get(props.dashboardOrganisationTypeId);
    });

    return {
      getting,
      entity
    };
  }
});
</script>