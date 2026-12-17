// src/screens/LoginScreen/LoginFunction.ts
import { useState } from 'react';
import { Alert } from 'react-native';
import { useAuth } from '../../context';
import { ROUTES } from '../../navigation/routes.js';
import type {
  AuthContextData,
  LoginScreenReturn,
  UseLoginScreenParams,
} from '../../types';

export function useLoginLogic({
  navigation,
}: UseLoginScreenParams): LoginScreenReturn {
  const { signIn, isLoading }: AuthContextData = useAuth();

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [accepted, setAccepted] = useState<boolean>(false);

  function toggleAccepted(): void {
    setAccepted((prev) => !prev);
  }

  function goToRegister(): void {
    navigation.navigate(ROUTES.CADASTRO);
  }

  function isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  async function handleContinue(): Promise<void> {
    if (!email.trim() || !password) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Atenção', 'Informe um e-mail válido.');
      return;
    }

    if (!accepted) {
      Alert.alert('Atenção', 'Você precisa aceitar os termos.');
      return;
    }

    try {
      await signIn(email.trim(), password);
      // ✅ NÃO navegar manualmente.
      // Quando `user` deixar de ser null, o RootNavigator (App.js)
      // desmonta o AuthStack e monta o AppStack — a Home aparece sozinha.
      // navigation.replace(ROUTES.HOME_MAP);  ← REMOVIDO
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Não foi possível entrar.';

      if (message.toLowerCase().includes('não encontrado')) {
        Alert.alert(
          'Conta não encontrada',
          'Não encontramos uma conta com esse e-mail. Deseja criar uma agora?',
          [
            { text: 'Tentar novamente', style: 'cancel' },
            { text: 'Criar cadastro', onPress: goToRegister },
          ],
        );
      } else {
        Alert.alert('Erro', message);
      }
    }
  }

  return {
    email,
    password,
    accepted,
    isLoading,
    setEmail,
    setPassword,
    toggleAccepted,
    goToRegister,
    handleContinue,
  };
}