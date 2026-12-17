// src/screens/HomeMapScreen/index.js
// ============================================================================
// HomeMapScreen — fluxo completo + rota + cronômetro fictício do motorista
// + botão "Perfil" reativado + botão "Sair" no cabeçalho
// ============================================================================
import { useEffect, useRef, useState } from 'react';
import {
  View, Text, ActivityIndicator, StyleSheet, Alert, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { ROUTES } from '../../navigation/routes';

import { useAuth } from '../../context/AuthContext';
import { useUserLocation } from '../../hooks/Location';
import { useCurrentAddress } from '../../hooks/useCurrentAddress';
import { fetchRoute } from '../../services/maps/serviceDirections';
import AppMap from '../../components/Map';
import StartTripModal from '../../components/StartTripModal';
import SelectVehicleModal from '../../components/SelectVehicleModal';
import PaymentModal from '../../components/PaymentModal';
import PixQRCodeModal from '../../components/PixQRCodeModal';
import SelectDriverModal from '../../components/SelectDriverModal';
import BottomNavBar from '../../components/BottomNavBar';
import { styles } from './styles';

// ⏱️ Tempo fictício (em segundos) até o motorista chegar.
const FAKE_DRIVER_ETA_SECONDS = 180; // 3 minutos

const PRICE_RANGES = {
  car:  { min: 15, max: 50 },
  moto: { min: 8,  max: 25 },
};

function getCoords(place) {
  if (!place) return null;
  const c = place.coords ?? place;
  if (typeof c.latitude === 'number' && typeof c.longitude === 'number') {
    return { latitude: c.latitude, longitude: c.longitude };
  }
  return null;
}

function formatEta(seconds) {
  if (seconds == null) return '--:--';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function HomeMapScreen({ navigation }) {
  // 👇 desestrutura signOut também
  const { user, signOut } = useAuth();
  const { region, loading, error } = useUserLocation();
  const { address, loading: loadingAddress } = useCurrentAddress(region);

  const mapRef = useRef(null);

  // ----- Estado do fluxo -----
  const [activeModal, setActiveModal] = useState(null);
  const [tripData, setTripData] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [price, setPrice] = useState(0);

  // ----- Estado da rota -----
  const [routeCoords, setRouteCoords] = useState(null);
  const [routeLoading, setRouteLoading] = useState(false);

  // ----- Estado do motorista/cronômetro -----
  const [driverInfo, setDriverInfo] = useState(null);
  const [driverEta, setDriverEta] = useState(null);
  const [tripStarted, setTripStarted] = useState(false);
  const [tripElapsed, setTripElapsed] = useState(0);

  // ----- Derivados -----
  const displayName = user?.name?.trim() || 'Usuário';
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const currentPlace = address
    ? {
        placeId: 'current',
        name: 'Minha localização atual',
        formattedAddress: [address.rua, address.bairro, address.cidade, address.estado]
          .filter(Boolean)
          .join(', '),
        address,
        coords: {
          latitude: region?.latitude ?? 0,
          longitude: region?.longitude ?? 0,
        },
      }
    : null;

  const origin = getCoords(tripData?.embark);
  const destination = getCoords(tripData?.destination);

  // ----- Efeitos -----
  useEffect(() => {
    if (!region || !mapRef.current) return;
    mapRef.current.animateToRegion(region, 600);
  }, [region]);

  // Carrega a rota sempre que origin/destination/veículo mudarem
  useEffect(() => {
    if (!origin || !destination) {
      setRouteCoords(null);
      return;
    }

    let cancelled = false;

    (async () => {
      setRouteLoading(true);
      const mode = selectedVehicle === 'moto' ? 'TWO_WHEELER' : 'DRIVE';
      const result = await fetchRoute(origin, destination, mode);
      if (cancelled) return;

      setRouteLoading(false);

      if (!result) {
        console.warn('[HomeMapScreen] rota não retornou coords');
        return;
      }

      setRouteCoords(result.coords);

      if (mapRef.current?.fitToCoordinates && result.coords.length > 1) {
        mapRef.current.fitToCoordinates(result.coords, {
          edgePadding: { top: 220, right: 60, bottom: 220, left: 60 },
          animated: true,
        });
      }
    })();

    return () => { cancelled = true; };
  }, [
    origin?.latitude, origin?.longitude,
    destination?.latitude, destination?.longitude,
    selectedVehicle,
  ]);

  // ----- Cronômetro: contagem regressiva do motorista -----
  useEffect(() => {
    if (driverEta === null || driverEta <= 0) return;

    const t = setTimeout(() => {
      setDriverEta((prev) => (prev === null ? null : Math.max(0, prev - 1)));
    }, 1000);

    return () => clearTimeout(t);
  }, [driverEta]);

  // ----- Cronômetro: tempo de viagem -----
  useEffect(() => {
    if (!tripStarted) return;

    const t = setInterval(() => {
      setTripElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(t);
  }, [tripStarted]);

  // ----- Fecha os modais MAS MANTÉM a rota visível -----
  const closeModals = () => {
    setActiveModal(null);
    setPaymentMethod(null);
    setPrice(0);
  };

  // ----- Aborta todo o fluxo -----
  const abortFlow = () => {
    setActiveModal(null);
    setTripData(null);
    setSelectedVehicle(null);
    setPaymentMethod(null);
    setPrice(0);
    setRouteCoords(null);
    setDriverInfo(null);
    setDriverEta(null);
    setTripStarted(false);
    setTripElapsed(0);
  };

  // ----- Cancelar corrida em andamento -----
  const handleCancelActiveTrip = () => {
    Alert.alert(
      'Cancelar corrida?',
      'O motorista será notificado da sua decisão.',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, cancelar',
          style: 'destructive',
          onPress: () => {
            setDriverInfo(null);
            setDriverEta(null);
            setTripStarted(false);
            setTripElapsed(0);
            setRouteCoords(null);
            setTripData(null);
            setSelectedVehicle(null);
          },
        },
      ],
    );
  };

  // ----- Finalizar viagem em andamento -----
  const handleEndTrip = () => {
    Alert.alert(
      'Finalizar viagem?',
      'A corrida será encerrada.',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Finalizar',
          onPress: () => {
            setDriverInfo(null);
            setDriverEta(null);
            setTripStarted(false);
            setTripElapsed(0);
            setRouteCoords(null);
            setTripData(null);
            setSelectedVehicle(null);
          },
        },
      ],
    );
  };

  // ----- Etapa 1 -----
  const handleStartTrip = ({ embark, destination }) => {
    setSelectedVehicle(null);
    setDriverInfo(null);
    setDriverEta(null);
    setTripStarted(false);
    setTripElapsed(0);
    setTripData({ embark, destination });
    setActiveModal('selectVehicle');
  };

  // ----- Etapa 2 -----
  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
    const { min, max } = PRICE_RANGES[vehicle] ?? PRICE_RANGES.car;
    const random = Math.random() * (max - min) + min;
    setPrice(Number(random.toFixed(2)));
    setActiveModal('payment');
  };

  // ----- Etapa 3 -----
  const handleSelectPayment = (method) => {
    setPaymentMethod(method);
    if (method === 'pix') setActiveModal('pix');
    else setActiveModal('selectDriver');
  };

  // ----- Etapa 4a -----
  const handlePixConfirmed = () => setActiveModal('selectDriver');

  // ----- Etapa 5: corrida confirmada -----
  const handleDriverAssigned = (driver) => {
    const veiculoLabel = selectedVehicle === 'car' ? 'Carro' : 'Moto';
    const pagamentoLabel = paymentMethod === 'pix' ? 'PIX' : 'Dinheiro';

    console.log('✅ Corrida confirmada:', {
      tripData, selectedVehicle, paymentMethod, price, driver,
      userId: user?.id,
    });

    Alert.alert(
      'Corrida confirmada! 🚗',
      `Motorista: ${driver.name}\n` +
      `Veículo: ${veiculoLabel}\n` +
      `Pagamento: ${pagamentoLabel}\n` +
      `Valor: R$ ${price.toFixed(2)}`,
    );

    closeModals();

    setDriverInfo(driver);
    setDriverEta(FAKE_DRIVER_ETA_SECONDS);
    setTripStarted(false);
    setTripElapsed(0);
  };

  // ----- Cancelamento durante a busca -----
  const handleDriverCancel = ({ reason, driver }) => {
    if (reason === 'cancel-after-assigned') {
      Alert.alert(
        'Corrida cancelada',
        'Você cancelou a corrida. O motorista foi notificado.',
      );
      console.log('❌ Corrida cancelada após aceite:', { driver });
      closeModals();
    } else {
      console.log('❌ Busca cancelada pelo cliente');
      closeModals();
    }
  };

  // ----- Navbar ----- perfil reativado
  const handleNavPress = (key) => {
    if (key === 'home') {
      setActiveModal('startTrip');
    } else if (key === 'profile') {
      navigation.navigate(ROUTES.PROFILE);
    }
  };

  // ----- Sair do app ----- 🆕
  const handleLogout = () => {
    const mensagem = tripStarted || driverInfo
      ? 'Você tem uma corrida em andamento. Deseja mesmo sair?'
      : 'Você será desconectado da sua conta.';

    Alert.alert(
      'Sair do app?',
      mensagem,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            try {
              if (typeof signOut === 'function') {
                await signOut();
              } else {
                Alert.alert(
                  'Atenção',
                  'A função signOut não foi encontrada no AuthContext.',
                );
              }
              // Se o AppNavigator for condicional (user ? ... : ...),
              // a tela volta para o login automaticamente.
            } catch (err) {
              const msg =
                err instanceof Error
                  ? err.message
                  : 'Não foi possível sair da conta.';
              Alert.alert('Erro', msg);
            }
          },
        },
      ],
    );
  };

  // ----- Render -----
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* 1️⃣ MAPA */}
      <View style={styles.mapArea}>
        {region ? (
          <AppMap
            ref={mapRef}
            style={StyleSheet.absoluteFill}
            initialRegion={region}
            showsUserLocation
            showsMyLocationButton={false}
            showsCompass={false}
            toolbarEnabled={false}
            route={routeCoords}
            origin={origin}
            destination={destination}
          />
        ) : (
          <View style={styles.mapLoading}>
            <ActivityIndicator size="large" color="#8155D6" />
            <Text style={styles.mapLoadingText}>
              {loading ? 'Obtendo sua localização…' : (error ?? 'Mapa indisponível')}
            </Text>
          </View>
        )}

        {/* Card do motorista + cronômetro */}
        {driverInfo && (
          <View style={[etaStyles.card, tripStarted && etaStyles.arrivedCard]}>
            <View style={etaStyles.row}>
              <View style={{ flex: 1 }}>
                <Text style={etaStyles.driverName}>{driverInfo.name}</Text>
                <Text style={etaStyles.label}>
                  {tripStarted
                    ? `Em andamento · ${formatEta(tripElapsed)}`
                    : driverEta > 0
                      ? 'Motorista chegando em'
                      : 'Motorista chegou!'}
                </Text>
              </View>

              {!tripStarted && driverEta > 0 && (
                <Text style={etaStyles.time}>{formatEta(driverEta)}</Text>
              )}
              {!tripStarted && driverEta === 0 && (
                <Text style={[etaStyles.time, { color: '#2E7D32' }]}>✓</Text>
              )}
              {tripStarted && (
                <Text style={[etaStyles.time, { color: '#2E7D32', fontSize: 24 }]}>🚗</Text>
              )}
            </View>

            {!tripStarted && driverEta > 0 && (
              <View style={etaStyles.progressBg}>
                <View
                  style={[
                    etaStyles.progressFill,
                    { width: `${(1 - driverEta / FAKE_DRIVER_ETA_SECONDS) * 100}%` },
                  ]}
                />
              </View>
            )}

            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              {!tripStarted && driverEta > 0 && (
                <TouchableOpacity
                  style={etaStyles.btnSecondary}
                  onPress={handleCancelActiveTrip}
                >
                  <Text style={etaStyles.btnSecondaryText}>Cancelar</Text>
                </TouchableOpacity>
              )}
              {!tripStarted && driverEta === 0 && (
                <TouchableOpacity
                  style={etaStyles.btnPrimary}
                  onPress={() => {
                    setTripStarted(true);
                    setTripElapsed(0);
                  }}
                >
                  <Text style={etaStyles.btnPrimaryText}>Iniciar viagem</Text>
                </TouchableOpacity>
              )}
              {tripStarted && (
                <TouchableOpacity style={etaStyles.btnPrimary} onPress={handleEndTrip}>
                  <Text style={etaStyles.btnPrimaryText}>Finalizar corrida</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {routeLoading && (
          <View style={styles.routeInfoCard}>
            <ActivityIndicator size="small" color="#8155D6" />
            <Text style={[styles.routeInfoText, { marginLeft: 8 }]}>
              Calculando rota…
            </Text>
          </View>
        )}
      </View>

      {/* 2️⃣ CABEÇALHO — com botão "Sair" no canto direito */}
      <SafeAreaView style={styles.topSafeArea} pointerEvents="box-none">
        <View style={styles.topCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{avatarLetter}</Text>
          </View>
          <View style={styles.topCardTextContainer}>
            <Text style={styles.greetingText}>Olá, {displayName}</Text>
            <Text style={styles.locationText} numberOfLines={1}>25 Mob</Text>
          </View>

          {/* 👇 BOTÃO SAIR */}
          <TouchableOpacity
            style={logoutStyles.button}
            onPress={handleLogout}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Sair do app"
          >
            <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* 3️⃣ NAVBAR */}
      <SafeAreaView edges={['bottom']} style={styles.bottomSafeArea}>
        <BottomNavBar
          active="home"
          onPressItem={handleNavPress}
          hiddenItems={['rides']}
        />
      </SafeAreaView>

      {/* 4️⃣ MODAIS */}
      <StartTripModal
        visible={activeModal === 'startTrip'}
        onClose={abortFlow}
        onConfirm={handleStartTrip}
        currentPlace={currentPlace}
        loadingAddress={loadingAddress}
        currentCoords={region}
      />

      <SelectVehicleModal
        visible={activeModal === 'selectVehicle'}
        onClose={abortFlow}
        onSelect={handleSelectVehicle}
      />

      <PaymentModal
        visible={activeModal === 'payment'}
        onClose={abortFlow}
        onSelect={handleSelectPayment}
        price={price}
        vehicle={selectedVehicle}
      />

      <PixQRCodeModal
        visible={activeModal === 'pix'}
        onClose={abortFlow}
        onConfirm={handlePixConfirmed}
        price={price}
      />

      <SelectDriverModal
        visible={activeModal === 'selectDriver'}
        onCancel={handleDriverCancel}
        onAssigned={handleDriverAssigned}
      />
    </View>
  );
}

// ----- Estilos do card do cronômetro -----
const etaStyles = StyleSheet.create({
  card: {
    position: 'absolute',
    top: 130,
    left: 16,
    right: 16,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  arrivedCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  time: {
    fontSize: 22,
    fontWeight: '800',
    color: '#8155D6',
    marginLeft: 12,
  },
  progressBg: {
    height: 6,
    backgroundColor: '#EEE',
    borderRadius: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8155D6',
    borderRadius: 3,
  },
  btnSecondary: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#F3E8FF',
  },
  btnSecondaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8155D6',
  },
  btnPrimary: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#8155D6',
  },
  btnPrimaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFF',
  },
});

// ----- Estilos do botão "Sair" (no cabeçalho) ----- 🆕
const logoutStyles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#FFD1D1',
  },
});