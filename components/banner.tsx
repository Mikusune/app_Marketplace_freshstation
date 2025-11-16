import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface BannerProps {
  imageUrl?: string;
  onPress?: () => void;
}

export function Banner({ 
  imageUrl = 'https://i.ibb.co/8xZK9wP/fresh-vegetables-banner.png',
  onPress 
}: BannerProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <TouchableOpacity 
      style={[styles.banner, { backgroundColor: isDark ? '#1F2937' : '#F0F0F0' }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.bannerImage}
        contentFit="cover"
        transition={300}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 150,
    marginHorizontal: 20,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 24,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
});
