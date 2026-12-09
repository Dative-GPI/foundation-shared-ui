<template>
  <FSLoadTile
    v-if="getting"
    :selectable="props.selectable"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
  />
  <FSDeviceOrganisationTileUI
    v-else-if="entity"
    :imageId="entity.imageId"
    :label="entity.label"
    :code="entity.code"
    :deviceConnectivity="entity.connectivity"
    :deviceWorstAlert="entity.worstAlert"
    :deviceAlerts="entity.alerts"
    :modelStatuses="entity.modelStatuses"
    :deviceStatuses="entity.status?.statuses"
    :selectable="props.selectable"
    :alertTo="props.alertTo"
    :modelValue="props.modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  />
</template>

<script lang="ts">
import { defineComponent, type PropType, watch } from "vue";
import { type RouteLocationRaw } from "vue-router";

import { useDeviceOrganisation } from "@dative-gpi/foundation-core-services/composables";

import FSDeviceOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDeviceOrganisationTileUI.vue";
import FSLoadTile from "@dative-gpi/foundation-shared-components/components/tiles/FSLoadTile.vue";

export default defineComponent({
  name: "FSDeviceOrganisationTile",
  components: {
    FSDeviceOrganisationTileUI,
    FSLoadTile
  },
  props: {
    deviceOrganisationId: {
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
    },
    alertTo: {
      type: [Function, null] as PropType<((alertId: string) => RouteLocationRaw) | null>,
      required: false,
      default: null
    }
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { get, getting, entity } = useDeviceOrganisation();

    watch(() => props.deviceOrganisationId, () => {
      get(props.deviceOrganisationId);
    }, { immediate: true });

    return {
      props,
      getting,
      entity
    };
  }
});
</script>