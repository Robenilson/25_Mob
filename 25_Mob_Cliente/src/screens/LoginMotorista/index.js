// src/screens/LoginScreen/index.js
import { useState } from 'react';
import {
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { useLoginLogic } from './useLoginLogic';
import { styles } from './styles';

export default function LoginScreen({ navigation }) {
  const {
    email,
    password,
    accepted,
    isLoading,
    setEmail,
    setPassword,
    toggleAccepted,
    goToRegister,
    handleContinue,
  } = useLoginLogic({ navigation });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>

          {navigation.canGoBack() && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back-outline" size={30} color="#000" />
            </TouchableOpacity>
          )}

          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/images/logo.jpg')}
              style={styles.logoImage}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.title}>Entrar na sua conta</Text>
          <Text style={styles.subtitle}>
            Informe seu e-mail e senha para acessar
          </Text>

          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Sua senha"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              textContentType="password"
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword((prev) => !prev)}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={22}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.helperSmall}>
            Sua senha é pessoal e intransferível.
          </Text>

          <TouchableOpacity
            style={styles.termsRow}
            onPress={toggleAccepted}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
              {accepted && <Ionicons name="checkmark" size={16} color="#FFF" />}
            </View>
            <Text style={styles.termsText}>
              Li e aceito os termos de uso e a política de privacidade.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              (!accepted || isLoading || !email || !password) && styles.buttonDisabled,
            ]}
            disabled={!accepted || isLoading || !email || !password}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={goToRegister}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Criar cadastro</Text>
          </TouchableOpacity>

          <Text style={styles.registerHint}>
            É novo por aqui? Crie sua conta em menos de 1 minuto.
          </Text>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}