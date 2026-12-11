<template>
  <FSMap
    v-model:currentLayer="currentLayer"
    :bounds="bounds"
    v-model:center="center"
    v-model:zoom="zoom"
    :enableScrollWheelZoom="true"
  >
    <FSMapMarkerClusterGroup
      :expected-layers="3"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        :latlng="{ lat: 45.904565, lng: 6.423869 }"
        :selected="selectedIndex === 0"
        :label="$tr('ui.examples.centre-station', 'Centre station')"
        variant="pin"
        @click="zoomOn($event.latlng, 0)"
      />
      <FSMapMarker
        :latlng="{ lat: 45.915748, lng: 6.469506 }"
        :selected="selectedIndex === 1"
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.les-confins', 'Les confins')"
        variant="pin"
        @click="centerOn($event.latlng, 1)"
      />
      <FSMapMarker
        :latlng="{ lat: 43.915748, lng: 6.469506 }"
        :selected="selectedIndex === 2"
        :color="ColorEnum.Primary"
        :label="$tr('ui.examples.le-sud', 'Le sud')"
        variant="pin"
        @click="zoomOn($event.latlng, 2)"
        @auxclick="centerOn($event.latlng, 2)"
      />
    </FSMapMarkerClusterGroup>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds, LatLngLiteral } from "leaflet";

import { ColorEnum, MapLayers } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "MapClickablePinMap",
  setup() {
    const currentLayer = ref(MapLayers.Map);
    const bounds = ref<LatLngBounds | null>(null);
    const center = ref<number[] | null>(null);
    const zoom = ref(10);
    const selectedIndex = ref<number | null>(null);

    const centerOn = (latlng: LatLngLiteral, index: number): void => {
      center.value = [latlng.lat, latlng.lng];
      selectedIndex.value = index;
    };

    const zoomOn = (latlng: LatLngLiteral, index: number): void => {
      zoom.value = 15;
      centerOn(latlng, index);
    };

    return {
      ColorEnum,
      bounds,
      center,
      currentLayer,
      selectedIndex,
      zoom,
      centerOn,
      zoomOn
    };
  }
});
</script>
