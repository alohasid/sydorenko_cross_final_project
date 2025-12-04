import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useColors } from '../constants/colors';

export default function HistoryScreen() {
  const colors = useColors();
  const history = useSelector((state: RootState) => state.history.items);

  if (history.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text, fontSize: 18 }}>
          No bookings yet
        </Text>
      </View>
    );
  }

  return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>Booking History</Text>
            <FlatList
              data={history}
              keyExtractor={(item) => item.id + item.timestamp}
              renderItem={({ item }) => (
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>
                        {item.name}
                      </Text>
                      <Text style={{ color: '#00C2FF', fontWeight: 'bold' }}>
                        ${item.price}
                      </Text>
                      <Text style={{ color: '#888', fontSize: 12, marginTop: 4 }}>
                        {new Date(item.timestamp).toLocaleString()}
                      </Text>
                    </View>
              )}
            />
          </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  card: {
      padding: 16,
      borderRadius: 14,
      marginBottom: 12,
      elevation: 3,
      shadowColor: '#000',
      shadowOpacity: 0.1,
    },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});