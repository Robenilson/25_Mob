// src/components/PaymentModal/styles.js
import { StyleSheet } from 'react-native';
import { modalBase } from '../../styles/modalStyles';

export const styles = StyleSheet.create({
  backdrop: modalBase.backdrop,
  card: {
    ...modalBase.card,
    padding: 20,
    paddingBottom: 28,
  },

  title: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', marginBottom: 16 },
  priceBox: {
    backgroundColor: '#F3EEFB',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  priceLabel: { fontSize: 12, color: '#555' },
  price: { fontSize: 30, fontWeight: '800', color: '#8155D6', marginTop: 4 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7FA',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  optionIcon: { fontSize: 28, marginRight: 14 },
  optionLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  optionDesc: { fontSize: 12, color: '#777', marginTop: 2 },
  cancel: { alignItems: 'center', paddingVertical: 14, marginTop: 4 },
  cancelText: { color: '#8155D6', fontSize: 15, fontWeight: '600' },
});