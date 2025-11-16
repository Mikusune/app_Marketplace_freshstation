import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface HeaderProps {
  location?: string;
}

export function ShopHeader({ location = 'Bandung, Jawa Barat' }: HeaderProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <ThemedView style={styles.header}>
      <View style={styles.logoContainer}>
        <Image
          source={{ uri: 'http://192.168.1.3:8080/assets/assets_dashboard/images/logo.svg' }}
          style={styles.logo}
          contentFit="contain"
        />
      </View>
      <View style={[styles.location, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
        <Ionicons name="location-outline" size={14} color={isDark ? '#9CA3AF' : '#666'} />
        <ThemedText style={styles.locationText}>{location}</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 16,
  },
  logoContainer: {
    width: 120,
    height: 50,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
});
