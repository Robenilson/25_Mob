// src/services/maps/serviceDirections.js
// ============================================================================
// Chama a Routes API (NEW) do Google Maps e retorna a polyline decodificada.
// Endpoint: https://routes.googleapis.com/directions/v2:computeRoutes
// ============================================================================

const API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

function decodePolyline(encoded) {
  const points = [];
  let index = 0;
  const len = encoded.length;
  let lat = 0;
  let lng = 0;

  while (index < len) {
    let b;
    let shift = 0;
    let result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
  }

  return points;
}

/**
 * @param {{latitude:number, longitude:number}} origin
 * @param {{latitude:number, longitude:number}} destination
 * @param {'DRIVE'|'WALK'|'BICYCLE'|'TWO_WHEELER'} travelMode
 */
export async function fetchRoute(origin, destination, travelMode = 'DRIVE') {
  if (!API_KEY) {
    console.warn('[routes] EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ausente');
    return null;
  }
  if (!origin || !destination) {
    console.warn('[routes] origin/destination inválidos:', { origin, destination });
    return null;
  }

  const url = 'https://routes.googleapis.com/directions/v2:computeRoutes';

  const body = {
    origin: { location: { latLng: origin } },
    destination: { location: { latLng: destination } },
    travelMode, // DRIVE para carro, TWO_WHEELER para moto
    routingPreference: 'TRAFFIC_AWARE',
    languageCode: 'pt-BR',
  };

  const headers = {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': API_KEY,
    // FieldMask é OBRIGATÓRIO na Routes API
    'X-Goog-FieldMask':
      'routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline',
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    const json = await response.json();

    if (!response.ok || !json.routes?.length) {
      console.warn('[routes] resposta inesperada:', {
        status: response.status,
        error: json.error,
      });
      return null;
    }

    const route = json.routes[0];
    const coords = decodePolyline(route.polyline.encodedPolyline);

    console.log('[routes] ✅ rota recebida:', {
      pontos: coords.length,
      distancia: route.distanceMeters,
      duracao: route.duration,
    });

    return {
      coords,
      distanceMeters: route.distanceMeters ?? 0,
      duration: route.duration ?? null, // ex: "1234s"
    };
  } catch (err) {
    console.warn('[routes] erro de rede:', err);
    return null;
  }
}