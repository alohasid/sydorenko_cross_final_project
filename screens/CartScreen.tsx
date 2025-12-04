import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { removeFromCart, clearCart } from '../store/cartSlice';
import { useColors } from '../constants/colors';
import AnimatedCartItem from '../components/AnimatedCartItem';
import { addToHistory } from '../store/historySlice';

export default function CartScreen() {
  const colors = useColors();
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item)  => sum + parseFloat(item.price) * item.quantity, 0);

    const handleCheckout = () => {
      if (cart.length === 0) return;
      dispatch(addToHistory(cart));
      dispatch(clearCart());
      alert('Booking completed!');
    };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      {cart.length === 0 ? (
        <Text style={[styles.empty, { color: colors.textSecondary }]}>Cart empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item, index }) => (
              <AnimatedCartItem item={item} index={index} />
            )}
          />
          <View style={styles.footer}>
            <Text style={[styles.total, { color: colors.text }]}>Всього: ${total.toFixed(2)}</Text>
            <PrimaryButton title="Checkout" onPress={handleCheckout} />
            <PrimaryButton title="Clear" onPress={() => dispatch(clearCart())} style={{ marginTop: 8, backgroundColor: '#FF4444' }} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 18 },
  item: { padding: 16, margin: 8, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  remove: { color: '#FF4444' },
  footer: { padding: 20 },
  total: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
});