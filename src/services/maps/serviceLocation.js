// src/services/maps/serviceLocation.js
// ============================================================================
// Camada de acesso à localização do dispositivo.
// Hoje: expo-location. Amanhã: qualquer outro — só este arquivo muda.
// Nada de estado React aqui, só funções.
// Tipos vêm de `types/location`.
// ============================================================================
import * as Location from 'expo-location';
import { EMPTY_ADDRESS } from '../../types'; // (não usado aqui — só registro de import)

/** @typedef {import('../../types').Region} Region */
/** @typedef {import('../../types').Coords} Coords */

/** @type {Region} */
export const DEFAULT_REGION = {
  latitude: -23.55052,
  longitude: -46.633308,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

/**
 * @param {Coords} coords
 * @param {number} [delta]
 * @returns {Region}
 */
const toRegion = (coords, delta = 0.01) => ({
  latitude: coords.latitude,
  longitude: coords.longitude,
  latitudeDelta: delta,
  longitudeDelta: delta,
});

/**
 * Pede permissão de localização em primeiro plano.
 * @returns {Promise<'granted' | 'denied' | 'undetermined'>}
 */
export async function requestLocationPermission() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status;
}

/**
 * Obtém a posição atual (uma vez).
 * @returns {Promise<Region>}
 */
export async function getCurrentRegion() {
  const pos = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });
  return toRegion(pos.coords);
}

/**
 * Acompanha mudanças de posição.
 * @param {(region: Region) => void} onUpdate
 * @returns {Promise<{ remove: () => void }>}
 */
export async function watchRegion(onUpdate) {
  return Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      distanceInterval: 10,
      timeInterval: 5000,
    },
    (p) => onUpdate(toRegion(p.coords))
  );
}