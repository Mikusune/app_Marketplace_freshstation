import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Banner {
  id: string;
  image: string;
}

const banners: Banner[] = [
  {
    id: '1',
    image: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png',
  },
  {
    id: '2',
    image: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-2.png',
  },
  {
    id: '3',
    image: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-3.png',
  },
];

interface BannerCarouselProps {
  onPress?: () => void;
}

export function BannerCarousel({ onPress }: BannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / (event.nativeEvent.layoutMeasurement.width || 315));
    setCurrentIndex(currentIndex);
  };

  return (
    <View style={styles.carouselContainer}>
      <ScrollView
        horizontal
        pagingEnabled
        scrollEventThrottle={16}
        onScroll={handleScroll}
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
      >
        {banners.map((banner) => (
          <TouchableOpacity
            key={banner.id}
            style={[styles.bannerWrapper, { backgroundColor: isDark ? '#1F2937' : '#F0F0F0' }]}
            onPress={onPress}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: banner.image }}
              style={styles.bannerImage}
              contentFit="cover"
              transition={300}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentIndex ? '#10B981' : '#D1D5DB',
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carouselContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  scrollView: {
    height: 150,
    borderRadius: 15,
    overflow: 'hidden',
  },
  bannerWrapper: {
    width: 360,
    height: 150,
    borderRadius: 15,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
