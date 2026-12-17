// src/components/AddressModal/styles.js
import { StyleSheet } from 'react-native';
import { modalBase } from '../../styles/modalStyles';

export const styles = StyleSheet.create({
  // Renomeie as chaves para casar com o componente (modalOverlay/modalCard)
  modalOverlay: modalBase.backdrop,
  modalCard: {
    ...modalBase.card,
    padding: 20,
    paddingBottom: 24,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },

  modalInput: {
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1A1A1A',
    marginBottom: 16,
  },
  modalButton: {
    backgroundColor: '#8155D6',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  modalButtonDisabled: { opacity: 0.5 },
  modalButtonText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
});