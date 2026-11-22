// src/screens/ProfileScreen/index.js
import {
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { GENERO_OPTIONS } from '../../types';
import { DISPLAY_MAP } from '../CadastroScreen/masks';
import { useProfileLogic } from './useProfileLogic';
import { styles } from './styles';

export default function ProfileScreen({ navigation }) {
  const {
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
  } = useProfileLogic({ navigation });

  const source = isEditing ? form : profile;
  const display = (key, value) => {
    const fmt = DISPLAY_MAP[key];
    return fmt ? fmt(value) : value ?? '';
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFE600" />
          <Text style={styles.loadingText}>Carregando perfil...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {navigation.canGoBack() && (
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Ionicons name="chevron-back-outline" size={30} color="#FFF" />
          </TouchableOpacity>
        )}

        <Text style={styles.title}>
          {isEditing ? 'Editar perfil' : 'Meu perfil'}
        </Text>
        <Text style={styles.subtitle}>
          {isEditing
            ? 'Altere seus dados e confirme para salvar.'
            : 'Seus dados cadastrados no app 25 Mob.'}
        </Text>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* NOME / SOBRENOME */}
        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.label}>NOME</Text>
            <TextInput
              style={[styles.input, !isEditing && styles.inputReadOnly]}
              value={source?.name ?? ''}
              onChangeText={(v) => setField('name', v)}
              editable={isEditing}
              autoCorrect={false}
            />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>SOBRENOME</Text>
            <TextInput
              style={[styles.input, !isEditing && styles.inputReadOnly]}
              value={source?.surname ?? ''}
              onChangeText={(v) => setField('surname', v)}
              editable={isEditing}
              autoCorrect={false}
            />
          </View>
        </View>

        {/* DATA DE NASCIMENTO */}
        <Text style={styles.label}>DATA DE NASCIMENTO</Text>
        <TextInput
          style={[styles.input, !isEditing && styles.inputReadOnly]}
          value={display('birthDate', source?.birthDate)}
          onChangeText={(v) => setField('birthDate', v)}
          editable={isEditing}
          keyboardType="numeric"
          maxLength={10}
        />

        {/* CPF */}
        <Text style={styles.label}>CPF</Text>
        <TextInput
          style={[styles.input, !isEditing && styles.inputReadOnly]}
          value={display('cpf', source?.cpf)}
          onChangeText={(v) => setField('cpf', v)}
          editable={isEditing}
          keyboardType="numeric"
          maxLength={14}
        />

        {/* E-MAIL */}
        <Text style={styles.label}>E-MAIL</Text>
        <TextInput
          style={[styles.input, !isEditing && styles.inputReadOnly]}
          value={source?.email ?? ''}
          onChangeText={(v) => setField('email', v)}
          editable={isEditing}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* TELEFONE */}
        <Text style={styles.label}>TELEFONE</Text>
        <TextInput
          style={[styles.input, !isEditing && styles.inputReadOnly]}
          value={display('phone', source?.phone)}
          onChangeText={(v) => setField('phone', v)}
          editable={isEditing}
          keyboardType="phone-pad"
          maxLength={15}
        />

        {/* SEXO */}
        <Text style={styles.sectionLabel}>SEXO</Text>
        <View style={styles.pillsContainer}>
          {GENERO_OPTIONS.map((option) => {
            const selected = source?.gender === option;
            if (isEditing) {
              return (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.pillButton,
                    selected && styles.pillButtonSelected,
                  ]}
                  onPress={() => setField('gender', option)}
                >
                  <Text style={styles.pillText}>{option}</Text>
                </TouchableOpacity>
              );
            }
            return (
              <View
                key={option}
                style={[
                  styles.pillButton,
                  selected && styles.pillButtonSelected,
                ]}
              >
                <Text style={styles.pillText}>{option}</Text>
              </View>
            );
          })}
        </View>

        {/* AÇÕES */}
        {isEditing ? (
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.actionSecondary,
                isSaving && styles.actionDisabled,
              ]}
              onPress={cancelEdit}
              disabled={isSaving}
            >
              <Text style={styles.actionSecondaryText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.actionPrimary,
                isSaving && styles.actionDisabled,
              ]}
              onPress={save}
              disabled={isSaving}
            >
              <Text style={styles.actionPrimaryText}>
                {isSaving ? 'Salvando...' : 'Salvar'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[styles.actionButton, styles.actionPrimary]}
              onPress={startEdit}
            >
              <Text style={styles.actionPrimaryText}>Editar</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}