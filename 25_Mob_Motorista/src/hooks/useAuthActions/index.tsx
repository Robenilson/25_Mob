// src/hooks/useAuthActions.ts
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User, UserRole } from '../../types';
import type { Cadastro } from '../../types/cadastro';
import {
  authenticateUser,
  createUser,
  updateUserRole,
} from '../../services/serviceUser';

// 👇 A MESMA chave usada pelo useAuthState para persistir. Ajuste se necessário.
const USER_STORAGE_KEY = '@user';

type Deps = {
  user: User | null;
  setUser: (u: User | null) => void;
  setIsLoading: (v: boolean) => void;
};

export function useAuthActions({ user, setUser, setIsLoading }: Deps) {
  const signUp = useCallback(
    async (data: Cadastro): Promise<User> => {
      setIsLoading(true);
      try {
        const newUser = await createUser(data);
        setUser(newUser);
        return newUser;
      } finally {
        setIsLoading(false);
      }
    },
    [setUser, setIsLoading],
  );

  const signIn = useCallback(
    async (email: string, password: string): Promise<void> => {
      setIsLoading(true);
      try {
        const found = await authenticateUser(email.trim(), password);
        if (!found) {
          throw new Error('Usuário não encontrado. Faça o cadastro primeiro.');
        }
        setUser(found);
      } finally {
        setIsLoading(false);
      }
    },
    [setUser, setIsLoading],
  );

  const signOut = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      // ✅ Limpa a persistência ANTES de zerar o estado em memória,
      //    garantindo que ao reabrir o app o usuário NÃO volte logado.
      await AsyncStorage.removeItem(USER_STORAGE_KEY);
      setUser(null);
    } catch (err) {
      // Se a limpeza falhar, ainda assim zera o estado em memória
      // para não deixar o usuário "meio logado".
      setUser(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [setUser, setIsLoading]);

  const updateRole = useCallback(
    async (role: UserRole) => {
      if (!user) return;
      setIsLoading(true);
      try {
        const updated = await updateUserRole(user.id, role);
        setUser(updated);
      } finally {
        setIsLoading(false);
      }
    },
    [user, setUser, setIsLoading],
  );

  return { signUp, signIn, signOut, updateRole };
}