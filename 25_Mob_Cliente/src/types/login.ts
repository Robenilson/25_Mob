// src/types/login.ts
// ============================================================================
// Contratos da tela de Login: formulário + navegação + hook.
// Não importa nada de auth — o `isLoading` do retorno é só um número
// que vem do contexto, mas o contrato do hook o expõe sem acoplar.
// ============================================================================

/** Estado do formulário de login. */
export interface LoginData {
  phone: string;
  email: string;
  accepted: boolean;
}

/**
 * Tipo mínimo de navegação que o hook precisa.
 * Permite testar o hook sem montar o React Navigation inteiro.
 * Se for reutilizado por outras telas, promova para `types/navigation.ts`.
 */
export interface NavigationLike {
  navigate: (screen: string) => void;
  replace: (screen: string) => void;
  canGoBack: () => boolean;
  goBack: () => void;
}

/** Parâmetros recebidos por `useLoginScreen`. */
export interface UseLoginScreenParams {
  navigation: NavigationLike;
}

/** Contrato de retorno de `useLoginScreen` — a tela só conhece isto. */
export interface LoginScreenReturn {
  // estados
  email: string;
  password: string;
  accepted: boolean;
  isLoading: boolean;

  // setters
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  toggleAccepted: () => void;

  // ações
  goToRegister: () => void;
  handleContinue: () => Promise<void>;
}