// src/components/SelectVehicleModal/index.js
// ============================================================================
// Modal de escolha do tipo de veículo: Carro ou Moto.
// ============================================================================
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

const OPTIONS = [
  {
    key: 'car',
    label: 'Carro',
    icon: '🚗',
    desc: 'Mais conforto · 4 passageiros',
    priceHint: 'R$ 15 – R$ 50',
  },
  {
    key: 'moto',
    label: 'Moto',
    icon: '🏍️',
    desc: 'Mais rápido · 1 passageiro',
    priceHint: 'R$ 8 – R$ 25',
  },
];

export default function SelectVehicleModal({ visible, onClose, onSelect }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Escolha o veículo</Text>
          <Text style={styles.subtitle}>Selecione como deseja viajar</Text>

          {OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={styles.option}
              onPress={() => onSelect(opt.key)}
              activeOpacity={0.75}
            >
              <Text style={styles.optionIcon}>{opt.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.optionLabel}>{opt.label}</Text>
                <Text style={styles.optionDesc}>{opt.desc}</Text>
              </View>
              <Text style={styles.optionPrice}>{opt.priceHint}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.cancel} onPress={onClose} activeOpacity={0.7}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}