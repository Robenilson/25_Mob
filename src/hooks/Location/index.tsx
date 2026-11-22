// src/hooks/Location/index.tsx
// ============================================================================
// Hook orquestrador de localização (GPS).
// Responsabilidades:
//   • estado (region, error, loading)
//   • ciclo de vida (permissão, get inicial, watch)
//   • chamar serviceLocation (NÃO expo-location diretamente)
// Tipos vêm de `types/location`.
// ============================================================================
import { useEffect, useState } from 'react';
import type { Region } from '../../types';
import {
  DEFAULT_REGION,
  requestLocationPermission,
  getCurrentRegion,
  watchRegion,
} from '../../services/maps/serviceLocation';

/**
 * @returns {{
 *   region: Region | null;
 *   error: string | null;
 *   loading: boolean;
 * }}
 */
export function useUserLocation() {
  const [region, setRegion] = useState<Region | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let sub: { remove: () => void } | null = null;

    (async () => {
      try {
        const status = await requestLocationPermission();
        if (cancelled) return;

        if (status !== 'granted') {
          setError('Permissão de localização negada.');
          setRegion(DEFAULT_REGION);
          setLoading(false);
          return;
        }

        const current = await getCurrentRegion();
        if (cancelled) return;

        setRegion(current);
        setLoading(false);

        const newSub = await watchRegion((next) => {
          if (cancelled) return;
          setRegion(next);
        });

        if (cancelled) {
          newSub.remove();
          return;
        }
        sub = newSub;
      } catch (err: unknown) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Falha ao obter localização.');
        setRegion(DEFAULT_REGION);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      if (sub) sub.remove();
    };
  }, []);

  return { region, error, loading };
}