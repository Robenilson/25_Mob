// src/context/AuthProvider.tsx
// ============================================================================
// AuthProvider — agrega ESTADO (useAuthState) + AÇÕES (useAuthActions)
// e publica TUDO no AuthContext. Esta é a peça que faltava o `signOut`.
// ============================================================================
import React, { useMemo } from 'react';
import { AuthContext } from './AuthContext';
import { useAuthState } from '../hooks/useAuthState';
import { useAuthActions } from '../hooks/useAuthActions';
import type { AuthContextData } from '../types/auth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, setUser, isLoading, setIsLoading } = useAuthState();

  // 👇 DESESTRUTURA TODAS as ações — inclusive signOut e updateRole
  const { signUp, signIn, signOut, updateRole } = useAuthActions({
    user,
    setUser,
    setIsLoading,
  });

  // 👇 useMemo evita re-render desnecessário dos consumidores
  const value = useMemo<AuthContextData>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      signIn,
      signUp,
      signOut,     // ✅ agora publicado
      updateRole,  // ✅ agora publicado
    }),
    [user, isLoading, signIn, signUp, signOut, updateRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}