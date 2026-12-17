// src/styles/modalStyles.js
// ============================================================================
// Estilo base compartilhado por TODOS os modais do app.
// Centraliza o card no meio da tela e padroniza bordas/largura.
//
// Uso em cada componente:
//   import { modalBase } from '../../styles/modalStyles';
//   backdrop: modalBase.backdrop,
//   card: { ...modalBase.card, padding: 20 },
// ============================================================================

export const modalBase = {
  // Fundo escuro com o card centralizado (horizontal e vertical)
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',   // centraliza verticalmente
    alignItems: 'center',       // centraliza horizontalmente
    padding: 20,                // respiro nas laterais em telas pequenas
  },

  // Card do modal (sem padding — cada modal define o seu)
  card: {
    width: '100%',
    maxWidth: 440,              // limite em tablets/web
    maxHeight: '85%',           // não estoura a tela em aparelhos pequenos
    backgroundColor: '#FFF',
    borderRadius: 24,           // os 4 cantos arredondados
    overflow: 'hidden',
  },
};