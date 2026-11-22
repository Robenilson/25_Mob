// src/hooks/useAuthState.ts
// ============================================================================
// Estado do usuário + persistência de sessão (login automático).
// - No boot: lê `@user` do AsyncStorage e hidrata.
// - Enquanto hidrata: isLoading = true (splash no RootNavigator).
// - Exporta USER_STORAGE_KEY para o useAuthActions reutilizar (fonte única).
// ============================================================================
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User } from '../../types';

// 👇 Chave ÚNICA usada por useAuthState e useAuthActions. Mantenha idêntica.
export const USER_STORAGE_KEY = '@user';

export function useAuthState() {
  const [user, setUser] = useState<User | null>(null);

  // ⚠️ Começa TRUE — enquanto o AsyncStorage é lido, o RootNavigator
  //    mostra splash e evita "flash" do Login antes de saber se há sessão.
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(USER_STORAGE_KEY);
        if (cancelled) return;

        if (raw) {
          const parsed = JSON.parse(raw) as User;
          setUser(parsed);
        }
      } catch (err) {
        // Não relança: em caso de erro de leitura, o usuário
        // simplesmente cai no Login. Melhor que travar o app.
        console.warn('[useAuthState] falha ao hidratar sessão:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, []);

  return { user, setUser, isLoading, setIsLoading };
}