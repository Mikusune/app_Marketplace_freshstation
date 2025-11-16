import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Product } from '@/services/api';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(parseInt(price));
  };

  const stockStatus = parseInt(product.stok) > 0 ? 'Tersedia' : 'Habis';
  const stockColor = parseInt(product.stok) > 0 ? '#10B981' : '#EF4444';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <ThemedView style={[styles.card, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' }]}>
        {/* Image Container */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.gambar }}
            style={styles.image}
            contentFit="cover"
            transition={300}
          />
          {product.is_featured === '1' && (
            <View style={styles.featuredBadge}>
              <ThemedText style={styles.featuredText}>⭐ Featured</ThemedText>
            </View>
          )}
        </View>

        {/* Content Container */}
        <View style={styles.content}>
          {/* Product Name */}
          <ThemedText style={styles.productName} numberOfLines={2}>
            {product.nama_produk}
          </ThemedText>

          {/* Brand and Type */}
          <View style={styles.brandContainer}>
            <ThemedText style={styles.brand}>{product.brand}</ThemedText>
            <ThemedText style={styles.type}>• {product.kode_type}</ThemedText>
          </View>

          {/* Weight */}
          <ThemedText style={styles.weight}>{product.berat}g</ThemedText>

          {/* Price Container */}
          <View style={styles.priceContainer}>
            <ThemedText style={styles.price}>{formatPrice(product.harga_jual)}</ThemedText>
          </View>

          {/* Stock Status */}
          <View style={[styles.stockContainer, { backgroundColor: stockColor + '20' }]}>
            <View style={[styles.stockDot, { backgroundColor: stockColor }]} />
            <ThemedText style={[styles.stockText, { color: stockColor }]}>
              {stockStatus} ({product.stok})
            </ThemedText>
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  featuredBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FBBF24',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  featuredText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    padding: 16,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 22,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  brand: {
    fontSize: 13,
    opacity: 0.7,
    marginRight: 8,
  },
  type: {
    fontSize: 13,
    opacity: 0.7,
  },
  weight: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 12,
  },
  priceContainer: {
    marginBottom: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
  },
  stockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  stockDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  stockText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
