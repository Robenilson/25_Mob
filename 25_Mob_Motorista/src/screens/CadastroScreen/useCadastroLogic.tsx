// src/screens/CadastroScreen/useCadastroLogic.js  (ou cadastroFunction.js)
import { useState } from 'react';
import { Alert } from 'react-native';
import { useAuth  } from '../../context/AuthContext';
import { INITIAL_CADASTRO ,GENERO_OPTIONS } from '../../types';
import { DISPLAY_MAP, onlyDigits } from './masks';
import { validarCadastro } from './validators';
import {  ROUTES } from '../../navigation/routes';

export function useCadastroLogic({ navigation }) { // 👈 Nome alterado aqui
  const { signUp, isLoading } = useAuth();

  const [dados, setDados] = useState(INITIAL_CADASTRO);
  const [confirmPassword, setConfirmPassword] = useState('');

  function setField(key, value) {
    const hasMask = key in DISPLAY_MAP;
    const finalValue = hasMask ? onlyDigits(value) : value;
    setDados((prev) => ({ ...prev, [key]: finalValue }));
  }

  function goBack() {
    navigation.goBack();
  }

  async function handleSubmit() {
    const erros = validarCadastro(dados, confirmPassword);
    if (erros.length > 0) {
      Alert.alert('Atenção', erros.join('\n'));
      return;
    }

    try {
      const user = await signUp(dados);
      
      Alert.alert('Cadastro realizado!', `Bem-vindo(a), ${user.name}!`);

      // 👇 NOVA LÓGICA AQUI 👇
      if (user.gender === GENERO_OPTIONS[0]) {
        // Redireciona direto para a tela de segurança/opções
        navigation.replace(ROUTES.SECURITYCONTACTSCREEN); // (Ou o nome de rota que você escolheu)
      } else {
        // Fluxo normal para homens ou outros gêneros  não   
        navigation.replace(ROUTES.HOME_MAP);  
      }
      // 👆 FIM DA NOVA LÓGICA 👆

    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Não foi possível cadastrar.';
      Alert.alert('Erro', message);
    }
  }

  return {
    dados,
    confirmPassword,
    isLoading,
    setField,
    setConfirmPassword,
    goBack,
    handleSubmit,
  };
}