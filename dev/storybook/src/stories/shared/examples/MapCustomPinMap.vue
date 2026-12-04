<template>
  <FSMap
    v-model:currentLayer="currentLayer"
    :bounds="bounds"
    :allowedLayers="allowedLayers"
    :grayscale="false"
    :enableScrollWheelZoom="true"
  >
    <FSMapMarkerClusterGroup
      :expected-layers="2"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        :latlng="{ lat: 45.904565, lng: 6.423869 }"
        :selected="true"
        :label="$tr('ui.examples.centre-station', 'Centre station')"
        variant="pin"
        :to="{ name: 'About' }"
      />
      <FSMapMarker
        :latlng="{ lat: 45.915748, lng: 6.469506 }"
        :selected="false"
        :label="$tr('ui.examples.les-confins', 'Les confins')"
        variant="pin"
        :to="{ name: 'About' }"
      />
    </FSMapMarkerClusterGroup>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds } from "leaflet";

import { MapLayers } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "MapCustomPinMap",
  setup() {
    const currentLayer = ref(MapLayers.Snow);
    const allowedLayers = [MapLayers.Map, MapLayers.Imagery, MapLayers.Snow, MapLayers.OpenStreetMap];
    const bounds = ref<LatLngBounds | null>(null);

    return {
      allowedLayers,
      bounds,
      currentLayer
    };
  }
});
</script>
