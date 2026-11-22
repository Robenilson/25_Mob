// src/components/SelectDriverModal/index.js
// ============================================================================
// Modal de busca automática de motorista.
//
// Estados:
//   'searching'  → buscando / aguardando resposta
//   'found'      → um motorista aceitou (com opção de cancelar corrida)
//   'no-drivers' → ninguém aceitou (com botão "Buscar novamente")
//
// Correções desta versão:
//   • isActiveRef evita setState após o modal fechar
//   • Botão "Cancelar corrida" também no estado 'found'
//   • Watchdog de 20s força 'no-drivers' se nada acontecer
// ============================================================================
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Modal, View, Text, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { styles } from './styles';

const MOCK_DRIVERS = [
  { id: '1', name: 'Carlos Silva',  rating: 4.9, distance: '0.8 km', vehicle: 'Fiat Cronos',      color: 'Prata',  plate: 'ABC-1D23' },
  { id: '2', name: 'Ana Souza',     rating: 4.8, distance: '1.2 km', vehicle: 'VW Polo',          color: 'Preto',  plate: 'DEF-5G67' },
  { id: '3', name: 'João Pereira',  rating: 4.7, distance: '1.6 km', vehicle: 'Hyundai HB20',     color: 'Branco', plate: 'GHI-9J01' },
  { id: '4', name: 'Marina Costa',  rating: 5.0, distance: '2.1 km', vehicle: 'Toyota Corolla',   color: 'Cinza',  plate: 'JKL-3M45' },
];

/** Simula a resposta de um motorista. Em produção, use o backend real. */
function simulateDriverResponse(index, attempt) {
  if (attempt === 0) return index === 2; // 1ª busca: só o 3º aceita
  return index === 0;                    // retry: o 1º aceita
}

export default function SelectDriverModal({ visible, onCancel, onAssigned }) {
  const [status, setStatus] = useState('searching');
  const [tentativa, setTentativa] = useState(0);
  const [driver, setDriver] = useState(null);

  const timersRef = useRef([]);
  const attemptsRef = useRef(0);
  const isActiveRef = useRef(false); // true só enquanto o modal está visível

  // ----- Utilitário: limpa todos os timers pendentes -----
  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  // ----- Agenda um timer e guarda a referência -----
  const schedule = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  // ----- Inicia uma nova busca -----
  const startSearch = useCallback(() => {
    clearTimers();
    setStatus('searching');
    setTentativa(0);
    setDriver(null);

    const attempt = attemptsRef.current;

    // Watchdog: se em 20s ninguém responder, força 'no-drivers'
    schedule(() => {
      if (!isActiveRef.current) return;
      setStatus((s) => (s === 'searching' ? 'no-drivers' : s));
      clearTimers();
    }, 20000);

    // Dispara a solicitação para cada motorista em sequência
    MOCK_DRIVERS.forEach((_d, index) => {
      const delayEnvio = 1500 + index * 2500;
      const delayResposta = delayEnvio + 1800;

      schedule(() => {
        if (!isActiveRef.current) return;
        setTentativa(index + 1);
      }, delayEnvio);

      schedule(() => {
        if (!isActiveRef.current) return;

        if (simulateDriverResponse(index, attempt)) {
          setDriver(MOCK_DRIVERS[index]);
          setStatus('found');
          clearTimers();
        } else if (index === MOCK_DRIVERS.length - 1) {
          setStatus('no-drivers');
          clearTimers();
        }
      }, delayResposta);
    });
  }, [clearTimers, schedule]);

  // ----- Abre / fecha o modal -----
  useEffect(() => {
    if (!visible) {
      isActiveRef.current = false;
      clearTimers();
      setStatus('searching');
      setTentativa(0);
      setDriver(null);
      attemptsRef.current = 0;
      return;
    }

    isActiveRef.current = true;
    startSearch();

    return () => {
      isActiveRef.current = false;
      clearTimers();
    };
  }, [visible, startSearch, clearTimers]);

  // ----- Ações -----
  const handleCancelSearch = () => {
    isActiveRef.current = false;
    clearTimers();
    onCancel?.({ reason: 'cancel-during-search' });
  };

  const handleCancelRide = () => {
    isActiveRef.current = false;
    clearTimers();
    onCancel?.({ reason: 'cancel-after-assigned', driver });
  };

  const handleAssigned = () => {
    isActiveRef.current = false;
    clearTimers();
    onAssigned?.(driver);
  };

  const handleRetry = () => {
    attemptsRef.current += 1;
    startSearch();
  };

  // ----- Render -----
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleCancelSearch}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>

          {/* ---------- BUSCANDO ---------- */}
          {status === 'searching' && (
            <>
              <ActivityIndicator size="large" color="#8155D6" />
              <Text style={[styles.title, { marginTop: 14 }]}>Buscando motorista…</Text>
              <Text style={styles.subtitle}>
                {tentativa === 0
                  ? 'Enviando sua solicitação para motoristas próximos'
                  : `Tentativa ${tentativa} — aguardando resposta…`}
              </Text>

              <View style={styles.pulse}>
                <View style={styles.pulseDot} />
                <Text style={styles.pulseText}>Procurando na região · até 5 km</Text>
              </View>

              <TouchableOpacity
                style={styles.cancel}
                onPress={handleCancelSearch}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelText}>Cancelar busca</Text>
              </TouchableOpacity>
            </>
          )}

          {/* ---------- MOTORISTA ACEITOU ---------- */}
          {status === 'found' && driver && (
            <>
              <View style={styles.successBadge}>
                <Text style={styles.successIcon}>✓</Text>
              </View>
              <Text style={styles.title}>Motorista aceitou!</Text>
              <Text style={styles.subtitle}>
                Seu motorista está a caminho. Vá até o ponto de embarque.
              </Text>

              <View style={styles.driverCard}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{driver.name.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{driver.name}</Text>
                  <Text style={styles.rating}>⭐ {driver.rating}</Text>
                  <Text style={styles.vehicle}>{driver.vehicle} · {driver.color}</Text>
                  <View style={styles.plateRow}>
                    <Text style={styles.plateLabel}>Placa</Text>
                    <Text style={styles.plate}>{driver.plate}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.etaRow}>
                <Text style={styles.etaLabel}>Chega em</Text>
                <Text style={styles.etaValue}>≈ 3 min</Text>
              </View>

              <TouchableOpacity
                style={styles.confirm}
                onPress={handleAssigned}
                activeOpacity={0.8}
              >
                <Text style={styles.confirmText}>Ok, entendi</Text>
              </TouchableOpacity>

              {/* 🔙 Cancelar mesmo após o aceite */}
              <TouchableOpacity
                style={styles.cancel}
                onPress={handleCancelRide}
                activeOpacity={0.7}
              >
                <Text style={[styles.cancelText, { color: '#D92D20' }]}>
                  Cancelar corrida
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* ---------- NENHUM MOTORISTA ---------- */}
          {status === 'no-drivers' && (
            <>
              <Text style={[styles.title, { textAlign: 'center' }]}>
                Nenhum motorista disponível
              </Text>
              <Text style={[styles.subtitle, { textAlign: 'center' }]}>
                Não encontramos motoristas na sua região agora.
                Você pode tentar de novo ou cancelar a corrida.
              </Text>

              <TouchableOpacity
                style={styles.confirm}
                onPress={handleRetry}
                activeOpacity={0.8}
              >
                <Text style={styles.confirmText}>🔄 Buscar novamente</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancel}
                onPress={handleCancelRide}
                activeOpacity={0.7}
              >
                <Text style={[styles.cancelText, { color: '#D92D20' }]}>
                  Cancelar corrida
                </Text>
              </TouchableOpacity>
            </>
          )}

        </View>
      </View>
    </Modal>
  );
}