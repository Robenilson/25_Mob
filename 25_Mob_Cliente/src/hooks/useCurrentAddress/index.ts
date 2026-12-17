// src/hooks/useCurrentAddress/index.ts
// ============================================================================
// Hook de geocoding reverso.
// Responsabilidade única: traduzir coordenadas em endereço estruturado.
// Todos os tipos vêm de `types/location` — nada declarado localmente.
// ============================================================================
import { useEffect, useState } from 'react';
import type { Address, Region } from '../../types';
import { getAddressFromCoords } from '../../services/maps/serviceGeocoding';

/**
 * @param {Region | null} region  coordenadas ou null para desligar
 * @returns {{
 *   address: Address | null;
 *   loading: boolean;
 *   error: string | null;
 * }}
 */
export function useCurrentAddress(region: Region | null) {
  const [address, setAddress] = useState<Address | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!region) {
      setAddress(null);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    getAddressFromCoords(region)
      .then((addr) => {
        if (cancelled) return;
        setAddress(addr);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Falha ao obter endereço.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region]);

  return { address, loading, error };
}