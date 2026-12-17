// src/components/StartTripModal/index.js
// ============================================================================
// Modal "Iniciar viagem" — padrão Uber/99/Waze:
//   • Embarque  → autocomplete (já vem com "Minha localização atual")
//   • Destino   → autocomplete; após escolher, vira caixa com ✏️ para reeditar
//   • Cada campo usa Google Places para filtrar enquanto digita
//   • Retorna { embark: PlaceDetails, destination: PlaceDetails }
// ============================================================================
import { useEffect, useState } from 'react';
import {
  Modal, View, Text, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import AddressSearchInput from '../AddressSearchInput';
import { EMPTY_ADDRESS } from '../../types';
import { styles } from './styles';

/** @typedef {import('../../types').PlaceDetails} PlaceDetails */
/** @typedef {import('../../types').StartTripPayload} StartTripPayload */

const EMPTY_PLACE = {
  placeId: '',
  name: '',
  formattedAddress: '',
  address: EMPTY_ADDRESS,
  coords: { latitude: 0, longitude: 0 },
};

export default function StartTripModal({
  visible,
  onClose,
  onConfirm,
  currentPlace,
  loadingAddress,
  currentCoords,
}) {
  const [embark, setEmbark] = useState(EMPTY_PLACE);
  const [destination, setDestination] = useState(EMPTY_PLACE);
  const [editingEmbark, setEditingEmbark] = useState(false);
  const [editingDestination, setEditingDestination] = useState(false); // 🆕

  // Reset ao fechar/abrir
  useEffect(() => {
    if (!visible) {
      setEmbark(EMPTY_PLACE);
      setDestination(EMPTY_PLACE);
      setEditingEmbark(false);
      setEditingDestination(false);
      return;
    }
    if (currentPlace) setEmbark(currentPlace);
  }, [visible, currentPlace]);

  const canStart = destination.placeId !== '' && embark.placeId !== '';

  const handleConfirm = () => {
    if (!canStart) return;
    onConfirm({ embark, destination });
  };

  // Verifica se o destino já foi escolhido
  const hasDestination = !!destination.formattedAddress;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.card}>
          <ScrollView
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
          >
            <Text style={styles.title}>Iniciar viagem</Text>

            {/* ---------- EMBARQUE ---------- */}
            <Text style={styles.sectionLabel}>EMBARQUE</Text>

            {editingEmbark ? (
              <AddressSearchInput
                placeholder="Onde você está?"
                currentCoords={currentCoords}
                onPlaceSelected={(place) => {
                  setEmbark(place);
                  setEditingEmbark(false);
                }}
              />
            ) : (
              <TouchableOpacity
                style={styles.addressBox}
                onPress={() => setEditingEmbark(true)}
                activeOpacity={0.7}
              >
                <View style={styles.dot} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.addressText} numberOfLines={1}>
                    {loadingAddress
                      ? 'Obtendo endereço…'
                      : (embark.formattedAddress || 'Toque para informar o embarque')}
                  </Text>
                  {!!embark.name && embark.formattedAddress && (
                    <Text style={styles.addressSecondary} numberOfLines={1}>
                      {embark.name}
                    </Text>
                  )}
                </View>
                <Text style={styles.editIcon}>✏️</Text>
              </TouchableOpacity>
            )}

            {/* ---------- DESTINO ---------- */}
            <Text style={styles.sectionLabel}>DESTINO</Text>

            {editingDestination || !hasDestination ? (
              <AddressSearchInput
                placeholder="Para onde você vai?"
                currentCoords={currentCoords}
                onPlaceSelected={(place) => {
                  setDestination(place);
                  setEditingDestination(false); // 🆕 fecha o modo edição
                }}
              />
            ) : (
              <TouchableOpacity
                style={styles.addressBox}
                onPress={() => setEditingDestination(true)} // 🆕 reabre para editar
                activeOpacity={0.7}
              >
                <View style={styles.dotDestination} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.addressText} numberOfLines={1}>
                    {destination.formattedAddress}
                  </Text>
                  {!!destination.name && destination.formattedAddress && (
                    <Text style={styles.addressSecondary} numberOfLines={1}>
                      {destination.name}
                    </Text>
                  )}
                </View>
                <Text style={styles.editIcon}>✏️</Text>
              </TouchableOpacity>
            )}

            {/* ---------- AÇÕES ---------- */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.button, styles.cancel]}
                onPress={onClose}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.confirm, !canStart && styles.disabled]}
                onPress={handleConfirm}
                disabled={!canStart}
                activeOpacity={0.7}
              >
                <Text style={styles.confirmText}>Iniciar</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}