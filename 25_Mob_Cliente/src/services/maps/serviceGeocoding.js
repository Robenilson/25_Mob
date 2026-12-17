// src/services/maps/serviceGeocoding.js
// ============================================================================
// Reverse geocoding: transforma coordenadas em endereço estruturado.
// Camada de acesso — nada de estado React aqui, só funções puras.
// Tipos vêm de `types/location`; lat/lng fica só nesta camada.
// ============================================================================
import * as Location from 'expo-location';

/** @typedef {import('../../types').Coords} Coords */
/** @typedef {import('../../types').Address} Address */

/**
 * Converte coordenadas em endereço estruturado.
 * @param {Coords | null} coords
 * @returns {Promise<Address | null>}
 */
export async function getAddressFromCoords(coords) {
  if (!coords) return null;

  try {
    const results = await Location.reverseGeocodeAsync({
      latitude: coords.latitude,
      longitude: coords.longitude,
    });

    const r = results?.[0];
    if (!r) return null;

    return {
      estado: r.region ?? '',
      cidade: r.city ?? r.subregion ?? '',
      bairro: r.district ?? r.subregion ?? '',
      rua: r.street ?? '',
    };
  } catch {
    return null;
  }
}

/**
 * Formata o endereço estruturado como string legível.
 * @param {Address | null | undefined} addr
 * @returns {string}
 */
export function formatAddress(addr) {
  if (!addr) return '';
  return [addr.rua, addr.bairro, addr.cidade, addr.estado]
    .filter(Boolean)
    .join(', ');
}