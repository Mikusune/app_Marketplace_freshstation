import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { RobustImage } from '@/components/robust-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface OfferItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  id_item?: string;
  nama_produk?: string;
  gambar?: string;
  harga_jual?: number;
  deskripsi?: string;
  stok?: number;
  weight?: string;
  rating?: number;
}

interface OfferCardProps {
  item: OfferItem;
  onPress?: () => void;
  onAddPress?: () => void;
}

export function OfferCard({ item, onPress, onAddPress }: OfferCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [imageError, setImageError] = useState(false);

  const handleImageError = (error: any) => {
    console.log('Image loading error:', error);
    setImageError(true);
  };

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Image Container */}
      <View style={styles.imageContainer}>
        {!imageError ? (
          <RobustImage
            uri={item.image}
            style={styles.cardImage}
            contentFit="contain"
            transition={300}
            onError={handleImageError}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="image-outline" size={40} color="#9CA3AF" />
          </View>
        )}
      </View>

      {/* Content */}
      <ThemedText style={styles.cardTitle} numberOfLines={2}>
        {item.name}
      </ThemedText>
      
      <ThemedText style={styles.cardDesc} numberOfLines={1}>
        {item.description}
      </ThemedText>

      {/* Footer */}
      <View style={styles.cardFooter}>
        <ThemedText style={styles.cardPrice}>{item.price}</ThemedText>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={onAddPress}
          activeOpacity={0.7}
        >
          <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 145,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DDD',
    padding: 12,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  imageContainer: {
    width: '100%',
    height: 95,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
  },
  cardImage: {
    width: 80,
    height: 80,
  },
  placeholderImage: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 4,
    lineHeight: 16,
  },
  cardDesc: {
    fontSize: 11,
    opacity: 0.6,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardPrice: {
    fontWeight: '700',
    fontSize: 13,
    color: '#10B981',
  },
  addButton: {
    backgroundColor: '#10B981',
    padding: 5,
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
