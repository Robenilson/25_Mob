// App.js
import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

import { AuthProvider } from './src/context';
import { useAuth } from './src/context/AuthContext';
import { initializeDatabase } from './src/database/migrations'; // 👈 IMPORTANTE

import { ROUTES } from './src/navigation/routes';

import LoginScreen from './src/screens/LoginMotorista';
import CadastroScreen from './src/screens/CadastroScreen';
import HomeMapScreen from './src/screens/HomeMapScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import Home from './src/screens/Home';
import RotaScreen from './src/screens/RotaScreen';
import SecurityContactScreen from './src/screens/securityContactRegistrationScreen/arquivo/index';
import RegisterVehicles from './src/screens/registerVehicles';

const Stack = createNativeStackNavigator();

// ----- Stack da área NÃO autenticada -----
function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.LOGIN_MOTORISTA}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={ROUTES.LOGIN_MOTORISTA} component={LoginScreen} />
      <Stack.Screen name={ROUTES.CADASTRO} component={CadastroScreen} />
    </Stack.Navigator>
  );
}

// ----- Stack da área AUTENTICADA -----
function AppStack() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.HOME_MAP}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={ROUTES.HOME_MAP} component={HomeMapScreen} />
      <Stack.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
      <Stack.Screen name={ROUTES.HOME} component={Home} />
      <Stack.Screen name={ROUTES.ROTA} component={RotaScreen} />
      <Stack.Screen
        name={ROUTES.SECURITYCONTACTSCREEN}
        component={SecurityContactScreen}
      />
      <Stack.Screen
        name={ROUTES.REGISTER_VEHICLES}
        component={RegisterVehicles}
      />
    </Stack.Navigator>
  );
}

// ----- Componente interno que consome o contexto -----
function RootNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#8155D6" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

// ----- App raiz -----
export default function App() {
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    const setupDatabase = async () => {
      try {
        await initializeDatabase();
        setIsDbReady(true);
      } catch (error) {
        console.error('Erro ao inicializar o banco de dados:', error);
        // Aqui você pode querer mostrar uma tela de erro para o usuário
        // ou tentar novamente. Por enquanto, apenas logamos.
      }
    };

    setupDatabase();
  }, []);

  // Enquanto o banco não estiver pronto, mostra um splash/loading
  if (!isDbReady) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#8155D6" />
      </View>
    );
  }

  // Banco pronto: renderiza o AuthProvider e a navegação
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
});