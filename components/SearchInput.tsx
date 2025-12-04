import { View, TextInput, StyleSheet } from 'react-native';
import { useColors } from '../constants/colors';
import { useState, useEffect } from 'react';

type Props = {
  onSearch: (query: string) => void;
};

export default function SearchInput({ onSearch }: Props) {
  const colors = useColors();
  const [text, setText] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(text);
    }, 300);
    return () => clearTimeout(timer);
  }, [text, onSearch]);

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Search services..."
        placeholderTextColor="#888"
        value={text}
        onChangeText={setText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
});