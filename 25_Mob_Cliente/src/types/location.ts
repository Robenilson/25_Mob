// src/types/location.ts
// ============================================================================
// Contratos de localização e endereço.
// Centraliza:
//   • Coords         → latitude/longitude puros
//   • Region         → coordenadas + deltas (formato do mapa)
//   • Address        → endereço estruturado (o app fala ISSO, não lat/lng)
//   • EMPTY_ADDRESS  → valor inicial reutilizável
//   • StartTripPayload → retorno do StartTripModal
// ============================================================================

/** Coordenadas puras. Base para Region. */
export interface Coords {
  latitude: number;
  longitude: number;
}

/** Região do mapa: coordenadas + deltas de zoom. */
export interface Region extends Coords {
  latitudeDelta: number;
  longitudeDelta: number;
}

/** Endereço estruturado — o que circula pelo app. */
export interface Address {
  estado: string;
  cidade: string;
  bairro: string;
  rua: string;
}

/** Valor inicial reutilizável (evita criar objeto literal em cada arquivo). */
export const EMPTY_ADDRESS: Address = {
  estado: '',
  cidade: '',
  bairro: '',
  rua: '',
};

/** Retorno do StartTripModal.onConfirm. */
export interface StartTripPayload {
  embark: Address;
  destination: Address;
}

// ---------- PLACES (autocomplete) ----------

/** Sugestão retornada pelo autocomplete. */
export interface PlaceSuggestion {
  placeId: string;
  description: string;      // "Rua Augusta, 100 - Consolação, São Paulo"
  mainText: string;         // "Rua Augusta, 100"
  secondaryText: string;    // "Consolação, São Paulo"
}

/** Lugar completo (após Place Details) — tem endereço + coords. */
export interface PlaceDetails {
  placeId: string;
  name: string;
  formattedAddress: string;
  address: Address;
  coords: Coords;
}

