// src/screens/ProfileScreen/styles.js
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#8155D6' },
  scrollContent: { padding: 24, paddingTop: 30, paddingBottom: 60 },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E0D0FF',
    marginBottom: 30,
    lineHeight: 24,
  },
  backButton: { marginBottom: 8 },
  row: { flexDirection: 'row', gap: 12 },
  halfField: { flex: 1 },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E0D0FF',
    marginBottom: 8,
    letterSpacing: 1,
  },

  input: {
    backgroundColor: '#E5E5EA',
    borderWidth: 2,
    borderColor: '#000000',
    borderRadius: 16,
    padding: 16,
    fontSize: 18,
    color: '#000000',
    marginBottom: 20,
  },

  // Modo somente leitura: fundo mais claro + borda suave
  inputReadOnly: {
    backgroundColor: '#F2F2F7',
    borderColor: '#C7C7CC',
    color: '#1A1A1A',
  },

  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E0D0FF',
    marginBottom: 16,
    letterSpacing: 1,
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  pillButton: {
    backgroundColor: '#E5E5EA',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
  },
  pillButtonSelected: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#000000',
  },
  pillText: { fontSize: 16, color: '#1A1A1A', fontWeight: '500' },

  startButton: {
    backgroundColor: '#FFE600',
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  startButtonText: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  loadingText: { color: '#E0D0FF', fontSize: 16 },

  errorText: {
    color: '#FFD1D1',
    fontSize: 14,
    marginBottom: 16,
  },

  // Ações (Editar / Cancelar / Salvar)
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionPrimary: {
    backgroundColor: '#FFE600',
  },
  actionSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  actionDisabled: { opacity: 0.6 },
  actionPrimaryText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  actionSecondaryText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});