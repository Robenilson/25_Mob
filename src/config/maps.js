// src/config/maps.ts
import { Platform } from 'react-native';
import * as Device from 'expo-device';

// --- Plataforma -------------------------------------------------------------
export const IS_ANDROID = Platform.OS === 'android';
export const IS_IOS     = Platform.OS === 'ios';
export const IS_WEB     = Platform.OS === 'web';

// --- Ambiente ---------------------------------------------------------------
// true apenas em aparelho físico. Emulador/simulador → false.
export const IS_PHYSICAL_DEVICE = Device.isDevice;

// --- Chaves -----------------------------------------------------------------
export const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? '';

// --- Decisão final ----------------------------------------------------------
// Google Maps: só em Android físico e com chave configurada.
export const USE_GOOGLE_MAPS =
  IS_ANDROID && IS_PHYSICAL_DEVICE && Boolean(GOOGLE_MAPS_API_KEY);

// Mapa nativo (Apple Maps / Google Android): só em device físico nativo.
export const MAPS_ENABLED =
  IS_PHYSICAL_DEVICE && (IS_ANDROID || IS_IOS);