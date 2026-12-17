import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from './routes';
import LoginMotorista from '../screens/LoginMotorista';
import HomeMapScreen from '../screens/HomeMapScreen/index';
import SecurityContactScreen from '../screens/securityContactRegistrationScreen/arquivo/index';
import RotaScreen from '../screens/RotaScreen/index';
import CadastroScreen from '../screens/CadastroScreen/index';
import RegisterVehicles from '../screens/registerVehicles';
import ProfileScreen from '../screens/ProfileScreen';

import Home from '../screens/Home';
const Stack = createNativeStackNavigator();
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={ROUTES.LOGIN_MOTORISTA}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name={ROUTES.LOGIN_MOTORISTA} component={LoginMotorista} />
        <Stack.Screen name={ROUTES.HOME_MAP} component={HomeMapScreen} />
        <Stack.Screen name={ROUTES.SECURITYCONTACTSCREEN} component={SecurityContactScreen} />
        <Stack.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
        <Stack.Screen name={ROUTES.ROTA} component={RotaScreen} />
        <Stack.Screen name={ROUTES.CADASTRO} component={CadastroScreen} />
        <Stack.Screen name={ROUTES.REGISTER_VEHICLES} component={RegisterVehicles} />
        <Stack.Screen name={ROUTES.HOME} component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}