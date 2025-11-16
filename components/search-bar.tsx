import React from 'react';
import { StyleSheet, View, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface SearchBarProps {
  placeholder?: string;
  onChangeText?: (text: string) => void;
}

export function SearchBar({ placeholder = 'Cari produk...', onChangeText }: SearchBarProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.searchContainer, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
      <Ionicons name="search-outline" size={20} color={isDark ? '#9CA3AF' : '#999'} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={isDark ? '#9CA3AF' : '#999'}
        style={[styles.searchInput, { color: isDark ? '#FFF' : '#000' }]}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 45,
    marginBottom: 16,
  },
  searchInput: {
    marginLeft: 8,
    fontSize: 14,
    flex: 1,
    height: '100%',
  },
});
