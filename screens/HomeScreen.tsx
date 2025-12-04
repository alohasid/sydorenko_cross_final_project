import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import Header from '../components/Header';
import {ServiceCard} from '../components/ServiceCard';
import { fetchServices } from '../api/services';
import { Service } from '../types';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../constants/screens';
import { useColors } from '../constants/colors';
import PrimaryButton from '../components/PrimaryButton';
import SearchInput from '../components/SearchInput';

export default function HomeScreen() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigation<any>();
  const colors = useColors();

  const handleServicePress = useCallback((serviceId: string) => {
    navigation.navigate(SCREENS.ServiceDetails, { serviceId });
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }: { item: Service }) => (
      <ServiceCard
        service={item}
        onPress={() => handleServicePress(item.id)}
      />
    ),
    [handleServicePress]
  );

  useEffect(() => {
    loadServices();
  }, []);

  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const loadServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchServices();
      setServices(data);
    } catch (err) {
      setError('Cold not upload details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Header />
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Header />
        <Text style={styles.errorText}>{error}</Text>
        <PrimaryButton title="Try again" onPress={loadServices} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      <SearchInput onSearch={setSearchQuery} />
      <FlatList
        data={filteredServices}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20,
    backgroundColor: '#fff'
  },
  loadingText: { marginTop: 16, fontSize: 16, color: '#666' },
  errorText: { color: 'red', textAlign: 'center', marginBottom: 20, fontSize: 16 },
  list: { padding: 16 },
});