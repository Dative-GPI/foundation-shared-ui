<template>
  <FSCol
    v-bind="rootAttrs($attrs)"
  >
    <FSMap
      :lockZoomOnFlyTo="true"
      v-model:center="center"
      :enableScrollWheelZoom="true"
      :showMyLocation="true"
      :zoom="5"
      v-model:currentLayer="mapLayer"
      @click:latlng="(latlng: any) => update({ latitude: latlng.lat, longitude: latlng.lng }, false)"
      v-bind="innerAttrs($attrs)"
    >
      <FSMapMarker
        v-if="actualParts.latitude && actualParts.longitude"
        :label="props.label"
        :icon="props.icon"
        :latlng="{ lat: actualParts.latitude, lng: actualParts.longitude }"
        :selected="true"
      />
    </FSMap>
    <FSCol>
      <FSAutoCompleteAddress
        :maxWidth="null"
        :modelValue="props.modelValue"
        @update:modelValue="$emit('update:modelValue', $event)"
      />
      <FSRow>
        <FSNumberField
          :label="$tr('ui.location.latitude', 'Latitude')"
          :modelValue="actualParts.latitude"
          :clearable="false"
          :rules="[NumberRules.max(90), NumberRules.min(-90), NumberRules.required()]"
          @update:modelValue="update({ latitude: $event }, true)"
        />
        <FSNumberField
          :label="$tr('ui.location.longitude', 'Longitude')"
          :modelValue="actualParts.longitude"
          :clearable="false"
          :rules="[NumberRules.max(180), NumberRules.min(-180), NumberRules.required()]"
          @update:modelValue="update({ longitude: $event }, true)"
        />
      </FSRow>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref, type PropType } from "vue";

import type { Address } from "@dative-gpi/foundation-shared-domain";
import { useAddress, useCompositeValue } from "@dative-gpi/foundation-shared-components/composables";
import { innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";
import { MapLayers, NumberRules } from "@dative-gpi/foundation-shared-components/models";

import FSAutoCompleteAddress from "@dative-gpi/foundation-shared-components/components/autocompletes/FSAutoCompleteAddress.vue";
import FSNumberField from "@dative-gpi/foundation-shared-components/components/fields/FSNumberField.vue"
import FSMapMarker from "@dative-gpi/foundation-shared-components/components/map/FSMapMarker.vue";
import FSMap from "@dative-gpi/foundation-shared-components/components/map/FSMap.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";


export function debounceAsync<T, U extends any[]>(
  callback: (...args: U) => Promise<T>,
  wait: number,
): (...args: U) => Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let rejectPromise: (((reason?: any) => void) | null) = null;

  return (...args: U) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    if (rejectPromise) {
      rejectPromise("debounced");
      rejectPromise = null;
    }

    // Un appel remplacé par un plus récent rejette la promesse qu'il a renvoyée (« debounced ») : l'appelant le sait.
    return new Promise<T>((resolve, reject) => {
      rejectPromise = reject;
      timeoutId = setTimeout(async () => {
        timeoutId = null;
        rejectPromise = null;
        try {
          resolve(await callback(...args));
        }
        catch (error) {
          reject(error);
        }
      }, wait);
    });
  };
}

export default defineComponent({
  name: "FSMapAddressField",
  inheritAttrs: false,
  components: {
    FSAutoCompleteAddress,
    FSNumberField,
    FSMapMarker,
    FSMap,
    FSRow,
    FSCol
  },
  emits: ["update:modelValue"],
  props: {
    label: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: true,
    },
    modelValue: {
      type: Object as PropType<Address | null>,
      required: false,
      default: null
    }
  },
  setup(props, { emit }) {
    const { reverseSearch } = useAddress();

    const mapLayer = ref(MapLayers.Map);

    const center = computed(() => {
      return props.modelValue ? [props.modelValue.latitude, props.modelValue.longitude] : null;
    });

    const reverseSearchDebounced = debounceAsync(reverseSearch, 500);

    // Champ composé (latitude + longitude ; l'adresse est recherchée à partir d'elles) : une coordonnée vidée donne
    // `null`, et l'autre reste affichée. `debounced` : recherche différée pendant la saisie, immédiate au clic sur la
    // carte.
    const { actualParts, update } = useCompositeValue<Address, { latitude: number | null, longitude: number | null }, boolean>({
      modelValue: () => props.modelValue,
      fromValue: (value) => ({ latitude: value?.latitude ?? null, longitude: value?.longitude ?? null }),
      toValue: async (parts, debounced) => {
        if (parts.latitude == null || parts.longitude == null) {
          return null;
        }
        let fullAddress;
        if (debounced) {
          try {
            fullAddress = await reverseSearchDebounced(parts.latitude, parts.longitude);
          }
          catch {
            // Recherche remplacée par une saisie plus récente, dont le résultat seul est émis.
            return null;
          }
        }
        else {
          fullAddress = await reverseSearch(parts.latitude, parts.longitude);
        }
        return { ...fullAddress, latitude: parts.latitude, longitude: parts.longitude };
      },
      emit: (value) => emit("update:modelValue", value)
    });

    return {
      innerAttrs,
      rootAttrs,
      props,
      center, 
      mapLayer,
      NumberRules,
      actualParts,
      update
    };
  }
});


</script>