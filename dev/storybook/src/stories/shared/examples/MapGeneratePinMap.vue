<template>
  <FSMap
    v-model:currentLayer="currentLayer"
    :bounds="bounds"
    :enableScrollWheelZoom="true"
  >
    <template
      #overlay-body
    >
      <FSButton
        @click="addRandomPin"
      >
        {{ $tr("ui.examples.add-random-pin", "Add Random Pin") }}
      </FSButton>
      <FSButton
        @click="removeFirstPin"
      >
        {{ $tr("ui.examples.remove-first-pin", "Remove First Pin") }}
      </FSButton>
    </template>
    <FSMapMarkerClusterGroup
      :expected-layers="pins.length"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        v-for="pin in pins"
        :key="pin.id"
        :latlng="{ lat: pin.latitude, lng: pin.longitude }"
        :label="pin.label"
        variant="pin"
        :color="ColorEnum.Error"
        @auxclick="removePin(pin.id)"
      />
    </FSMapMarkerClusterGroup>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds } from "leaflet";

import { uuidv4 } from "@dative-gpi/bones-ui";
import { ColorEnum, MapLayers } from "@dative-gpi/foundation-shared-components/models";

interface Pin {
  id: string;
  label: string;
  latitude: number;
  longitude: number;
}

const origins = [
  { latitude: 47.9946047, longitude: 0.1907672 },
  { latitude: 45.71175, longitude: 5.071489 },
  { latitude: 45.682349, longitude: 4.956942 },
  { latitude: 46.1158765, longitude: 13.2881119 }
];

export default defineComponent({
  name: "MapGeneratePinMap",
  setup() {
    const currentLayer = ref(MapLayers.Map);
    const bounds = ref<LatLngBounds | null>(null);
    const pins = ref<Pin[]>([]);

    const addRandomPin = (): void => {
      const origin = origins[Math.floor(Math.random() * origins.length)];
      pins.value.push({
        id: uuidv4(),
        label: `Pin ${pins.value.length + 1}`,
        latitude: origin.latitude + Math.random() * 10 - 5,
        longitude: origin.longitude + Math.random() * 10 - 5
      });
    };

    const removePin = (id: string): void => {
      pins.value = pins.value.filter((pin) => pin.id !== id);
    };

    const removeFirstPin = (): void => {
      pins.value = pins.value.slice(1);
    };

    return {
      ColorEnum,
      bounds,
      currentLayer,
      pins,
      addRandomPin,
      removeFirstPin,
      removePin
    };
  }
});
</script>
