import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useDispatch } from 'react-redux';
import { removeFromCart } from '../store/cartSlice';
import { useColors } from '../constants/colors';

type Props = {
  item: any;
  index: number;
};

export default React.memo(function AnimatedCartItem({ item, index }: Props) {
  const dispatch = useDispatch();
  const colors = useColors();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handleRemove = () => {
    opacity.value = withTiming(0, { duration: 300 });
    scale.value = withSpring(0.8);

    setTimeout(() => {
      dispatch(removeFromCart(item.id));
    }, 300);
  };

  return (
    <Animated.View style={[styles.item, animatedStyle, { backgroundColor: colors.card }]}>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          ${item.price} × {item.quantity}
        </Text>
      </View>
      <TouchableOpacity onPress={handleRemove} style={styles.removeBtn}>
        <Text style={styles.removeText}>×</Text>
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 12,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600' },
  price: { fontSize: 14, marginTop: 4 },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
});