// src/screens/ProfileScreen/useProfileLogic.js
import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../../context/AuthContext';
import { findUserById, updateUser } from '../../services/serviceUser';
import { DISPLAY_MAP, onlyDigits } from '../CadastroScreen/masks';
import { isValidDate, isValidEmail } from '../CadastroScreen/validators';

function validarPerfil(dados) {
  const erros = [];
  if (!dados.name || dados.name.trim().length < 2)
    erros.push('• Informe seu nome.');
  if (!dados.surname || dados.surname.trim().length < 2)
    erros.push('• Informe seu sobrenome.');
  if (!isValidDate(dados.birthDate))
    erros.push('• Data de nascimento inválida.');
  if (!dados.cpf || dados.cpf.length !== 11) erros.push('• CPF incompleto.');
  if (!isValidEmail(dados.email)) erros.push('• E-mail inválido.');
  if (!dados.phone || dados.phone.length < 10)
    erros.push('• Telefone inválido.');
  if (!dados.gender) erros.push('• Selecione o sexo.');
  return erros;
}

function toFormData(profile) {
  return {
    name: profile?.name ?? '',
    surname: profile?.surname ?? '',
    birthDate: profile?.birthDate ?? '',
    cpf: profile?.cpf ?? '',
    email: profile?.email ?? '',
    phone: profile?.phone ?? '',
    gender: profile?.gender ?? null,
  };
}

export function useProfileLogic({ navigation }) {
  const { user: authUser } = useAuth();

  // 👇 usa ID como chave de busca (mais estável que e-mail)
  const userId = authUser?.id ?? null;

  const [profile, setProfile] = useState(authUser ?? null);
  const [form, setForm] = useState(toFormData(authUser));
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const loadProfile = useCallback(async () => {
    if (!userId) {
      setIsLoading(false);
      setError('Usuário não autenticado.');
      return;
    }
    try {
      setIsLoading(true);
      setError(null);
      const found = await findUserById(userId);
      const current = found ?? authUser;
      setProfile(current);
      setForm(toFormData(current));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar perfil.');
      setProfile(authUser);
      setForm(toFormData(authUser));
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // 🔄 Atualiza sempre que a tela ganha foco (abertura, retorno de outra tela)
  useFocusEffect(
    useCallback(() => {
      if (!isEditing) loadProfile();
    }, [loadProfile, isEditing])
  );

  // ---------- edição ----------
  function startEdit() {
    setForm(toFormData(profile));
    setError(null);
    setIsEditing(true);
  }

  function cancelEdit() {
    setForm(toFormData(profile));
    setError(null);
    setIsEditing(false);
  }

  function setField(key, value) {
    const hasMask = key in DISPLAY_MAP;
    const finalValue = hasMask ? onlyDigits(value) : value;
    setForm((prev) => ({ ...prev, [key]: finalValue }));
  }

  async function save() {
    const erros = validarPerfil(form);
    if (erros.length > 0) {
      Alert.alert('Atenção', erros.join('\n'));
      return;
    }
    try {
      setIsSaving(true);
      setError(null);

      const updated = await updateUser(profile.id, form);

      setProfile(updated);
      setForm(toFormData(updated));
      setIsEditing(false);
      Alert.alert('Sucesso', 'Perfil atualizado!');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Não foi possível salvar.';
      setError(message);
      Alert.alert('Erro', message);
    } finally {
      setIsSaving(false);
    }
  }

  function goBack() {
    navigation.goBack();
  }

  return {
    profile,
    form,
    isLoading,
    isEditing,
    isSaving,
    error,
    setField,
    startEdit,
    cancelEdit,
    save,
    goBack,
    reload: loadProfile, // exposto caso queira refresh manual
  };
}