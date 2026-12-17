// src/components/SelectVehicleModal/styles.js
import { StyleSheet } from 'react-native';
import { modalBase } from '../../styles/modalStyles';

export const styles = StyleSheet.create({
  // 🎯 Base global aplicada
  backdrop: modalBase.backdrop,
  card: {
    ...modalBase.card,
    padding: 20,
    paddingBottom: 28,
  },

  title: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  subtitle: { fontSize: 13, color: '#777', marginTop: 4, marginBottom: 16 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7FA',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  optionIcon: { fontSize: 32, marginRight: 14 },
  optionLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  optionDesc: { fontSize: 12, color: '#777', marginTop: 2 },
  optionPrice: { fontSize: 12, color: '#8155D6', fontWeight: '600' },
  cancel: { alignItems: 'center', paddingVertical: 14, marginTop: 4 },
  cancelText: { color: '#8155D6', fontSize: 15, fontWeight: '600' },
});