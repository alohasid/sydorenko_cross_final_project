import React, { memo, useCallback } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Service } from '../types';
import { useColors } from '../constants/colors';

type Props = {
  service: Service;
  onPress: () => void;
};

export const ServiceCard = memo(({ service, onPress }: Props) => {
  const dispatch = useDispatch();

  const colors = useColors();
    const styles = StyleSheet.create({
      card: {
          borderRadius: 16,
          overflow: 'hidden',
          elevation: 6,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          marginBottom: 16,
        },
        image: {
          width: '100%',
          height: 160,
          backgroundColor: '#f0f0f0',
        },
        info: {
          padding: 14,
        },
        title: {
          fontSize: 17,
          fontWeight: '600',
        },
        price: {
          fontSize: 18,
          fontWeight: 'bold',
          marginTop: 4,
        },
      addBtn: { marginTop: 8, backgroundColor: '#00C2FF', padding: 8, borderRadius: 8, alignItems: 'center' },
      addText: { color: '#fff', fontWeight: '600' },
    });

    const handleAddToCart = useCallback((e) => {
            e.stopPropagation();
                dispatch(addToCart(service));
                alert('Added to the cart!');
  }, [dispatch, service.id]);

  const displayPrice = React.useMemo(() => `$${service.price}`, [service.price]);

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.card }]} onPress={onPress}>
      <Image source={{ uri: service?.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {service?.name}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>{displayPrice}</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={handleAddToCart}
        >
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});
