import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NavItem {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

interface BottomNavigationProps {
  items: NavItem[];
  activeIndex: number;
  onTabPress: (index: number, name: string) => void;
}

const navItems: NavItem[] = [
  { name: 'shop', label: 'Home', icon: 'home' },
  { name: 'explore', label: 'Explore', icon: 'search' },
  { name: 'cart', label: 'Cart', icon: 'cart-outline' },
  { name: 'favorite', label: 'Favorite', icon: 'heart-outline' },
  { name: 'account', label: 'Account', icon: 'person-outline' },
];

export function BottomNavigation({ activeIndex, onTabPress }: Omit<BottomNavigationProps, 'items'>) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.bottomNav, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF', borderTopColor: isDark ? '#374151' : '#E5E7EB' }]}>
      {navItems.map((item, index) => (
        <TouchableOpacity
          key={item.name}
          style={styles.navItem}
          onPress={() => onTabPress(index, item.name)}
          activeOpacity={0.7}>
          <Ionicons
            name={item.icon}
            size={24}
            color={activeIndex === index ? '#10B981' : isDark ? '#9CA3AF' : '#6B7280'}
          />
          <Text
            style={[
              styles.navLabel,
              {
                color: activeIndex === index ? '#10B981' : isDark ? '#9CA3AF' : '#6B7280',
              },
            ]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 80,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingBottom: 8,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 8,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
  },
});
