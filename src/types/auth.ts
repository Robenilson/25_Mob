// src/types/auth.ts
// ============================================================================
// Contrato do AuthContext — o que o `useAuth()` devolve.
// Consumido pelo AuthProvider e por qualquer tela que use `useAuth()`.
// ============================================================================
import type { Cadastro } from './cadastro';
import type { User } from './user';
import type { UserRole } from './role';

/**
 * Forma do valor publicado pelo `<AuthContext.Provider>`.
 * Cada propriedade é exatamente um dos campos que o AuthProvider
 * agrega (estado + ações).
 */
export interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  /**
   * Autentica o usuário com e-mail + senha.
   * Retorna `void` e publica `user`/`isAuthenticated` no contexto.
   * Lança erro caso as credenciais sejam inválidas ou a conta não exista.
   */
  signIn: (email: string, password: string) => Promise<void>;

  signUp: (data: Cadastro) => Promise<User>;

  /**
   * Encerra a sessão do usuário.
   * Limpa o `user` do contexto (e, se houver persistência,
   * também remove o dado do AsyncStorage/SecureStore).
   * Use `await signOut()` no caller.
   */
  signOut: () => Promise<void>;

  updateRole: (role: UserRole) => Promise<void>;
}