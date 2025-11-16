import { useEffect, useState } from 'react';
import { ScrollView, RefreshControl, StyleSheet, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedView } from '@/components/themed-view';
import { ShopHeader } from '@/components/shop-header';
import { SearchBar } from '@/components/search-bar';
import { BannerCarousel } from '@/components/banner-carousel';
import { OfferSection } from '@/components/offer-section';
import { OfferItem } from '@/components/offer-card';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { exclusiveOfferData, bestSellingData } from '@/constants/offers-data';

export default function ShopScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const colorScheme = useColorScheme();
  const router = useRouter();

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulasi refresh
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleCardPress = (item: OfferItem) => {
    console.log('Product pressed:', item);
    // Navigate to product detail screen with product data
    router.push({
      pathname: '/(tabs)/product-detail',
      params: { product: JSON.stringify(item) }
    });
  };

  const handleAddPress = (item: OfferItem) => {
    Alert.alert('Berhasil', `${item.name} ditambahkan ke keranjang`);
    console.log('Added to cart:', item);
  };

  const handleSeeAll = (section: string) => {
    console.log('See all:', section);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colorScheme === 'dark' ? '#fff' : '#000'}
          />
        }
      >
        {/* Header */}
        <ShopHeader location="Bandung, Jawa Barat" />

        {/* Search Bar */}
        <View style={styles.headerSection}>
          <SearchBar placeholder="Cari produk..." />
        </View>

        {/* Banner */}
        <BannerCarousel onPress={() => console.log('Banner pressed')} />

        {/* Exclusive Offer */}
        <OfferSection
          title="Penawaran Eksklusif"
          items={exclusiveOfferData}
          onSeeAll={() => handleSeeAll('exclusive')}
          onCardPress={handleCardPress}
          onAddPress={handleAddPress}
        />

        {/* Best Selling */}
        <OfferSection
          title="Best Selling"
          items={bestSellingData}
          onSeeAll={() => handleSeeAll('best-selling')}
          onCardPress={handleCardPress}
          onAddPress={handleAddPress}
        />

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
  },
  headerSection: {
    paddingHorizontal: 0,
    paddingBottom: 8,
  },
  bottomSpacing: {
    height: 32,
  },
});
