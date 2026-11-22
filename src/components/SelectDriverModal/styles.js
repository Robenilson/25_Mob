// src/components/SelectDriverModal/styles.js
import { StyleSheet } from 'react-native';
import { modalBase } from '../../styles/modalStyles';

export const styles = StyleSheet.create({
  backdrop: modalBase.backdrop,
  card: {
    ...modalBase.card,
    padding: 20,
    paddingBottom: 24,
  },

  // ----- Estados de busca -----
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#777',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  pulse: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3EEFB',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 18,
  },
  pulseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#8155D6',
    marginRight: 8,
  },
  pulseText: { fontSize: 12, color: '#555', fontWeight: '500' },

  // ----- Estado "motorista encontrado" -----
  successBadge: {
    alignSelf: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  successIcon: { color: '#FFF', fontSize: 30, fontWeight: '800' },

  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7FA',
    borderRadius: 16,
    padding: 14,
    marginTop: 18,
    marginBottom: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#8155D6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: { color: '#FFF', fontWeight: '800', fontSize: 20 },
  name: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  rating: { fontSize: 12, color: '#8155D6', fontWeight: '600', marginTop: 2 },
  vehicle: { fontSize: 13, color: '#444', marginTop: 4 },

  plateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  plateLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#999',
    marginRight: 6,
    letterSpacing: 1,
  },
  plate: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1A1A1A',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    letterSpacing: 1.5,
  },

  etaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EAF7EF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  etaLabel: { fontSize: 13, color: '#166534', fontWeight: '600' },
  etaValue: { fontSize: 16, color: '#166534', fontWeight: '800' },

  // ----- Botões -----
  confirm: {
    backgroundColor: '#8155D6',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  confirmText: { color: '#FFF', fontSize: 16, fontWeight: '700' },

  cancel: { alignItems: 'center', paddingVertical: 14, marginTop: 8 },
  cancelText: { color: '#8155D6', fontSize: 15, fontWeight: '600' },
});