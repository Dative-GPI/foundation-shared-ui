/// <reference types="@types/google.maps" />

// Faux Google Maps pour les tests de stories : pas de clé d'API ni de réseau en CI,
// et des résultats déterministes. Couvre ce qu'utilise `useAddress` (Places, Geocoder).

const DATIVE = {
  placeId: "ChIJg7vu-43P9EcRRNrbyDxFMDY",
  label: "Dative, Rue de Norvège, Colombier-Saugnieu, France",
  formattedAddress: "100 Rue de Norvège, 69125 Colombier-Saugnieu, France",
  latitude: 45.711741,
  longitude: 5.071675
};

const result = {
  place_id: DATIVE.placeId,
  formatted_address: DATIVE.formattedAddress,
  name: "Dative",
  geometry: { location: { lat: () => DATIVE.latitude, lng: () => DATIVE.longitude } },
  address_components: [
    { long_name: "Colombier-Saugnieu", short_name: "Colombier-Saugnieu", types: ["locality"] },
    { long_name: "France", short_name: "FR", types: ["country"] }
  ]
};

const OK = "OK";

export const installGoogleMapsMock = (): void => {
  const places = {
    PlacesServiceStatus: { OK },
    AutocompleteSessionToken: class {},
    AutocompleteService: class {
      getPlacePredictions(_request: unknown, callback: (predictions: unknown[], status: string) => void) {
        callback([{ place_id: DATIVE.placeId, description: DATIVE.label }], OK);
      }
    },
    PlacesService: class {
      getDetails(_request: unknown, callback: (place: unknown, status: string) => void) {
        callback(result, OK);
      }
    }
  };
  const maps = {
    places,
    GeocoderStatus: { OK },
    Geocoder: class {
      geocode(_request: unknown, callback: (results: unknown[], status: string) => void) {
        callback([result], OK);
      }
    }
  };
  (window as unknown as { google: { maps: unknown } }).google = { maps };
  // Position de l'utilisateur (`useAddress` la demande avant toute recherche) : refusée, comme sans autorisation.
  // Le navigateur de test ne répond jamais à la demande d'autorisation, la recherche attendrait sans fin.
  Object.defineProperty(navigator, "geolocation", {
    configurable: true,
    value: {
      getCurrentPosition: (_success: PositionCallback, error?: PositionErrorCallback | null) => error?.({ code: 1, message: "denied" } as GeolocationPositionError)
    }
  });
  (window as Window & { initMap?: Promise<void> }).initMap = Promise.resolve();
};
