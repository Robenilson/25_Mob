// src/components/PaymentModal/index.js
// ============================================================================
// Modal de pagamento: mostra o valor e oferece PIX ou Dinheiro.
// ============================================================================
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

export default function PaymentModal({ visible, onClose, onSelect, price, vehicle }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Forma de pagamento</Text>

          <View style={styles.priceBox}>
            <Text style={styles.priceLabel}>
              Valor estimado ({vehicle === 'car' ? 'Carro' : 'Moto'})
            </Text>
            <Text style={styles.price}>R$ {price.toFixed(2)}</Text>
          </View>

          <TouchableOpacity
            style={styles.option}
            onPress={() => onSelect('pix')}
            activeOpacity={0.75}
          >
            <Text style={styles.optionIcon}>⚡</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionLabel}>PIX</Text>
              <Text style={styles.optionDesc}>Pagamento instantâneo via QR Code</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={() => onSelect('cash')}
            activeOpacity={0.75}
          >
            <Text style={styles.optionIcon}>💵</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionLabel}>Dinheiro</Text>
              <Text style={styles.optionDesc}>Pague ao motorista no final</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancel} onPress={onClose} activeOpacity={0.7}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}