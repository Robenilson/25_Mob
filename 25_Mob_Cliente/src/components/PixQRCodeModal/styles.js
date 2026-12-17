// src/components/PixQRCodeModal/styles.js
import { StyleSheet } from 'react-native';
import { modalBase } from '../../styles/modalStyles';

export const styles = StyleSheet.create({
  backdrop: modalBase.backdrop,
  card: {
    ...modalBase.card,
    maxHeight: '90%',   // PIX precisa de um pouco mais de altura
    padding: 20,
    paddingBottom: 24,
  },

  title: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', textAlign: 'center' },
  price: {
    fontSize: 28,
    fontWeight: '800',
    color: '#8155D6',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  qrBox: {
    alignSelf: 'center',
    padding: 16,
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 16,
  },
  hint: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 12 },
  codeBox: {
    backgroundColor: '#F7F7FA',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  codeText: { fontSize: 11, color: '#333', fontFamily: 'monospace' },
  confirm: {
    backgroundColor: '#8155D6',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  cancel: { alignItems: 'center', paddingVertical: 12 },
  cancelText: { color: '#8155D6', fontSize: 15, fontWeight: '600' },
});