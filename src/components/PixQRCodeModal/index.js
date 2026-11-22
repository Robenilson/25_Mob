// src/components/PixQRCodeModal/index.js
// ============================================================================
// Modal de pagamento PIX: exibe QR Code + código "copia e cola".
// ============================================================================
import { Modal, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { styles } from './styles';

/** Gera um código PIX fictício para demonstração. */
function generatePixCode(price) {
  const seed = Math.random().toString(36).slice(2, 12).toUpperCase();
  return `00020126580014BR.GOV.BCB.PIX0136${seed}5204000053039865406${price.toFixed(2)}5802BR5905MOB25${seed}6304ABCD`;
}

export default function PixQRCodeModal({ visible, onClose, onConfirm, price }) {
  const pixCode = generatePixCode(price ?? 0);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Pague com PIX</Text>
            <Text style={styles.price}>R$ {(price ?? 0).toFixed(2)}</Text>

            <View style={styles.qrBox}>
              <QRCode value={pixCode} size={200} backgroundColor="#FFF" />
            </View>

            <Text style={styles.hint}>
              Escaneie o QR Code no app do seu banco ou use o código abaixo.
            </Text>

            <View style={styles.codeBox}>
              <Text style={styles.codeText} numberOfLines={3}>
                {pixCode}
              </Text>
            </View>

            <TouchableOpacity style={styles.confirm} onPress={onConfirm} activeOpacity={0.8}>
              <Text style={styles.confirmText}>Já paguei</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancel} onPress={onClose} activeOpacity={0.7}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}