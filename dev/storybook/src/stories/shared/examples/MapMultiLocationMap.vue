<template>
  <FSMap
    v-model:overlayMode="overlayMode"
    v-model:currentLayer="currentLayer"
    v-model:selectedLocationId="selectedLocationId"
    :bounds="bounds"
  >
    <FSMapMarkerClusterGroup
      :expected-layers="locations.length"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        v-for="location in locations"
        :key="location.id"
        variant="location"
        :icon="location.icon"
        :color="location.color || ColorEnum.Primary"
        :label="location.label"
        :latlng="{ lat: location.address.latitude, lng: location.address.longitude }"
      />
    </FSMapMarkerClusterGroup>
    <template
      #overlay-body
    >
      <FSRow
        padding="8px"
      >
        <FSSpan>
          {{ $tr("ui.examples.custom-overlay-with-fade-out", "Custom overlay with fade out") }}
        </FSSpan>
      </FSRow>
      <FSCol
        height="hug"
        style="min-height: 0"
      >
        <FSFadeOut
          height="100%"
        >
          <FSCol
            gap="10px"
            padding="8px"
          >
            <FSSpan
              v-for="index in 18"
              :key="index"
            >
              {{ $tr("ui.examples.left-overlay", "Left overlay") }}
            </FSSpan>
          </FSCol>
        </FSFadeOut>
      </FSCol>
    </template>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds } from "leaflet";

import { ColorEnum, MapLayers, MapOverlayPositions } from "@dative-gpi/foundation-shared-components/models";

const locations = [
  {
    id: "3fb7ebf0-3227-4767-bb96-001384efdd57",
    label: "Le Mans GERAL",
    address: {
      formattedAddress: "Bd Marie et Alexandre Oyon, 72100 Le Mans, France",
      locality: "Le Mans",
      country: "France",
      latitude: 47.9946047,
      longitude: 0.1907672,
      placeId: "EjJCb3VsZXZhcmQgTWFyaWUgZXQgQWxleGFuZHJlIE95b24sIExlIE1hbnMsIEZyYW5jZSIuKiwKFAoSCZdY4sE2j-JHEfQHbY7RQXwpEhQKEgkxqvMU0ojiRxF_4H1qTF0CaQ",
      placeLabel: "Boulevard Marie et Alexandre Oyon, Le Mans, France"
    }
  }, {
    id: "83963f32-6bd5-453d-b271-2b5a41672966",
    label: "Dative GPI",
    icon: "mdi-laptop",
    color: ColorEnum.Error,
    address: {
      formattedAddress: "100 rue de norvège, Colombier Saugnieu, France",
      locality: "Colombier Saugnieu",
      country: "France",
      latitude: 45.71175,
      longitude: 5.071489,
      placeId: "",
      placeLabel: "Dative, France"
    }
  },
  {
    id: "44e00e4b-ef50-4f88-9fb2-d94659ee5881",
    label: "Gerard Perrier Industrie",
    icon: "mdi-home",
    color: ColorEnum.Primary,
    address: {
      formattedAddress: "160 rue de norvège, Colombier Saugnieu, France",
      locality: "Colombier Saugnieu",
      country: "France",
      latitude: 45.71129,
      longitude: 5.071729,
      placeId: "",
      placeLabel: "GPI, France"
    }
  },
  {
    id: "4a3ced7a-d7e7-4004-b40a-ed57fa45615d",
    label: "Seirel Automatismes SAS",
    icon: "mdi-snowflake",
    color: ColorEnum.Error,
    address: {
      formattedAddress: "7 Rue Galilée, 69800 Saint-Priest, France",
      locality: "Saint-Priest",
      country: "France",
      latitude: 45.682349,
      longitude: 4.956942,
      placeId: "",
      placeLabel: "Seirel, France"
    }
  },
  {
    id: "0598187c-3c63-413c-bc82-86c279027955",
    label: "D.E.S. FRIUL DI MIEC",
    address: {
      formattedAddress: "Via Ermes di Colloredo, 33040 Salt UD, Italie",
      locality: "Salt",
      country: "Italie",
      latitude: 46.1158765,
      longitude: 13.2881119,
      placeId: "EjBWaWEgRXJtZXMgZGkgQ29sbG9yZWRvLCBQb3ZvbGV0dG8sIFVkaW5lLCBJdGFsaWUiLiosChQKEgl_rhjEJEp6RxGWfpMrWhzPkBIUChIJn70qOztKekcRlT3jhsw1_cY",
      placeLabel: "Via Ermes di Colloredo, Povoletto, Udine, Italie"
    }
  }
];

export default defineComponent({
  name: "MapMultiLocationMap",
  setup() {
    const currentLayer = ref(MapLayers.Imagery);
    const overlayMode = ref(MapOverlayPositions.Half);
    const selectedLocationId = ref<string | null>(null);
    const bounds = ref<LatLngBounds | null>(null);

    return {
      ColorEnum,
      bounds,
      currentLayer,
      locations,
      overlayMode,
      selectedLocationId
    };
  }
});
</script>
