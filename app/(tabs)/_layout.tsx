import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { BottomNavigation } from '@/components/bottom-navigation';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();

  // Determine active tab based on current route
  const routeMap: { [key: string]: number } = {
    shop: 0,
    index: 0,
    explore: 1,
    cart: 2,
    favorite: 3,
    account: 4,
  };

  const currentRoute = segments[segments.length - 1] || 'shop';
  const activeTab = routeMap[currentRoute] ?? 0;

  const handleTabPress = (index: number, name: string) => {
    if (name === 'shop') {
      router.push('/(tabs)/shop');
    } else if (name === 'explore') {
      router.push('/(tabs)/explore');
    } else if (name === 'cart') {
      router.push('/(tabs)/cart');
    } else if (name === 'favorite') {
      router.push('/(tabs)/favorite');
    } else if (name === 'account') {
      router.push('/(tabs)/account');
    }
  };

  return (
    <View style={styles.container}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="shop" />
        <Stack.Screen name="index" />
        <Stack.Screen name="explore" />
        <Stack.Screen name="cart" />
        <Stack.Screen name="favorite" />
        <Stack.Screen name="account" />
      </Stack>
      <BottomNavigation activeIndex={activeTab} onTabPress={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
