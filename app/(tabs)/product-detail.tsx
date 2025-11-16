import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons, AntDesign } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Product {
  id_item?: string;
  nama_produk?: string;
  gambar?: string;
  harga_jual?: number;
  deskripsi?: string;
  stok?: number;
  weight?: string;
  rating?: number;
  reviews?: number;
}

const ProductDetailScreen = () => {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const params = useLocalSearchParams();
  const [quantity, setQuantity] = useState(1);
  const [isDetailExpanded, setIsDetailExpanded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Parse product data from params
  const product: Product = params.product ? JSON.parse(params.product as string) : {};

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const toggleDetail = () => setIsDetailExpanded(prev => !prev);
  const toggleFavorite = () => setIsFavorite(prev => !prev);

  const handleAddToBasket = () => {
    setIsLoading(true);
    // Simulate adding to cart
    setTimeout(() => {
      setIsLoading(false);
      alert(`${quantity}x ${product.nama_produk} added to basket!`);
      setQuantity(1);
    }, 500);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const containerBg = isDark ? '#111827' : '#fff';
  const textColor = isDark ? '#fff' : '#000';
  const borderColor = isDark ? '#374151' : '#eee';
  const backgroundColor = isDark ? '#1F2937' : '#f7f7f7';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: containerBg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: borderColor, backgroundColor: containerBg }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Detail Produk</Text>
        <TouchableOpacity>
          <Ionicons name="share-outline" size={24} color={textColor} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={[styles.imageContainer, { backgroundColor }]}>
          <Image
            source={{
              uri: product.gambar || 'https://via.placeholder.com/200',
            }}
            style={styles.image}
            contentFit="contain"
            cachePolicy="memory-disk"
          />
        </View>

        {/* Product Info */}
        <View style={[styles.productInfo, { backgroundColor: containerBg }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.productName, { color: textColor }]}>
                {product.nama_produk || 'Produk'}
              </Text>
              <Text style={[styles.productWeight, { color: isDark ? '#9CA3AF' : '#888' }]}>
                {product.weight || 'Berat tidak tersedia'}, Harga
              </Text>
            </View>
            <TouchableOpacity onPress={toggleFavorite}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? '#EF4444' : textColor}
              />
            </TouchableOpacity>
          </View>

          {/* Quantity selector and price */}
          <View style={styles.quantityRow}>
            <TouchableOpacity onPress={decrement} style={[styles.quantityBtn, { borderColor }]}>
              <Text style={[styles.quantityBtnText, { color: textColor }]}>-</Text>
            </TouchableOpacity>
            <View style={[styles.quantityDisplay, { borderColor, backgroundColor }]}>
              <Text style={{ color: textColor }}>{quantity}</Text>
            </View>
            <TouchableOpacity onPress={increment} style={[styles.quantityBtn, { borderColor }]}>
              <Text style={[styles.quantityBtnText, { color: '#10B981' }]}>+</Text>
            </TouchableOpacity>

            <Text style={[styles.priceText, { color: '#10B981' }]}>
              {formatPrice((product.harga_jual || 0) * quantity)}
            </Text>
          </View>

          {/* Product detail */}
          <TouchableOpacity onPress={toggleDetail} style={[styles.detailTitle, { borderTopColor: borderColor }]}>
            <Text style={[styles.detailTitleText, { color: textColor }]}>Detail Produk</Text>
            <Ionicons
              name={isDetailExpanded ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={textColor}
            />
          </TouchableOpacity>
          {isDetailExpanded && (
            <Text style={[styles.detailDescription, { color: isDark ? '#9CA3AF' : '#999' }]}>
              {product.deskripsi || 'Deskripsi produk tidak tersedia. Produk berkualitas dan segar langsung dari supplier terpercaya kami.'}
            </Text>
          )}

          {/* Stok Information */}
          <TouchableOpacity style={[styles.rowLink, { borderBottomColor: borderColor }]}>
            <Text style={[styles.rowLinkText, { color: textColor }]}>Stok Tersedia</Text>
            <View style={[styles.badge, { backgroundColor }]}>
              <Text style={[styles.badgeText, { color: textColor }]}>
                {product.stok || 0} unit
              </Text>
            </View>
            <Ionicons name="checkmark-circle" size={20} color="#10B981" />
          </TouchableOpacity>

          {/* Review */}
          <TouchableOpacity style={[styles.rowLink, { borderBottomColor: borderColor }]}>
            <Text style={[styles.rowLinkText, { color: textColor }]}>Rating</Text>
            <View style={{ flexDirection: 'row', marginRight: 8 }}>
              {[...Array(5)].map((_, i) => (
                <AntDesign
                  key={i}
                  name="star"
                  size={16}
                  color={i < (product.rating || 4) ? '#FBBF24' : '#D1D5DB'}
                  style={{ marginRight: 2 }}
                />
              ))}
            </View>
            <Ionicons name="chevron-forward" size={20} color={textColor} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Add to basket button */}
      <TouchableOpacity
        style={[styles.addButton, { opacity: isLoading ? 0.7 : 1 }]}
        onPress={handleAddToBasket}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.addButtonText}>Tambah ke Keranjang</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  imageContainer: {
    height: 220,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  image: {
    height: 180,
    width: 180,
    borderRadius: 20,
  },
  productInfo: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 100,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  productWeight: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 14,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  quantityBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityBtnText: {
    fontSize: 20,
    fontWeight: '600',
  },
  quantityDisplay: {
    marginHorizontal: 12,
    borderWidth: 1,
    width: 35,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  priceText: {
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 'auto',
  },
  detailTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 10,
    marginBottom: 6,
  },
  detailTitleText: {
    fontWeight: '600',
    fontSize: 14,
  },
  detailDescription: {
    fontSize: 12,
    marginBottom: 20,
    lineHeight: 18,
  },
  rowLink: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: 15,
  },
  rowLinkText: {
    flex: 1,
    fontWeight: '600',
    fontSize: 14,
  },
  badge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#10B981',
    padding: 16,
    margin: 20,
    borderRadius: 15,
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});
