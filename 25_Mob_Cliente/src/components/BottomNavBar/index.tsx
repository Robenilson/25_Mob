// src/components/BottomNavBar/index.js
// ============================================================================
// Barra de navegação inferior.
// Apresentacional: NÃO sabe de auth/localização. Só recebe callbacks.
// Item ativo é decidido pelo pai via prop `active`.
// ============================================================================
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

const ITEMS = [
  { key: 'home',    label: 'Início',  emoji: '🏠', image: require('../../../assets/images/ir.jpg') },
  { key: 'rides',   label: 'Corridas', emoji: '🕒' },
  { key: 'profile', label: 'Perfil',   emoji: '👤' },
];

export default function BottomNavBar({ active = 'home', onPressItem }) {
  return (
    <View style={styles.container}>
      {ITEMS.map((item) => {
        const isActive = item.key === active;
        return (
          <TouchableOpacity
            key={item.key}
            style={styles.item}
            activeOpacity={0.7}
            onPress={() => onPressItem?.(item.key)}
          >
            {isActive ? (
              <View style={styles.activeIconCircle}>
                {item.image ? (
                  <Image source={item.image} style={styles.iconImage} resizeMode="cover" />
                ) : (
                  <Text style={styles.iconEmojiActive}>{item.emoji}</Text>
                )}
              </View>
            ) : (
              <Text style={styles.iconEmoji}>{item.emoji}</Text>
            )}
            <Text style={isActive ? styles.textActive : styles.textInactive}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
  },
  item: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  activeIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8155D6',
  },
  iconImage: { width: '100%', height: '100%' },
  iconEmoji: { fontSize: 22, opacity: 0.6 },
  iconEmojiActive: { fontSize: 20, color: '#FFF' },
  textActive: { color: '#8155D6', fontSize: 12, fontWeight: 'bold', marginTop: 2 },
  textInactive: { color: '#8A8A8A', fontSize: 12, marginTop: 2 },
});