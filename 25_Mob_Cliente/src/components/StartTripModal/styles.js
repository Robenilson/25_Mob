// src/components/StartTripModal/styles.js
import { StyleSheet } from 'react-native';
import { modalBase } from '../../styles/modalStyles';

export const styles = StyleSheet.create({
  // 🎯 Base global
  backdrop: modalBase.backdrop,
  card: modalBase.card,   // sem padding: o ScrollView interno já tem contentContainerStyle


  dot: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#8155D6',
},

// 🆕 Marcador do destino (verde, contrasta com o embarque roxo)
dotDestination: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#22C55E',
},

  // ===== Cabeçalho =====
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 12,
  },

  // ===== Rótulos de seção =====
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8155D6',
    letterSpacing: 0.5,
    marginTop: 16,
    marginBottom: 8,
  },

  // ===== Caixa de endereço (embarque — modo leitura) =====
  addressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#8155D6',
  },
  addressText: {
    fontSize: 15,
    color: '#1A1A1A',
  },
  addressSecondary: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  editIcon: { fontSize: 18 },

  selectedText: {
    marginTop: 8,
    fontSize: 13,
    color: '#3C8D2F',
  },

  // ===== Ações =====
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancel: { backgroundColor: '#EEE' },
  cancelText: { color: '#333', fontSize: 15, fontWeight: '600' },
  confirm: { backgroundColor: '#8155D6' },
  confirmText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  disabled: { opacity: 0.5 },
});