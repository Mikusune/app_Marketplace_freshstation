import React from 'react';
import { StyleSheet, View, TouchableOpacity, FlatList } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { OfferCard, OfferItem } from '@/components/offer-card';

interface OfferSectionProps {
  title: string;
  items: OfferItem[];
  onSeeAll?: () => void;
  onCardPress?: (item: OfferItem) => void;
  onAddPress?: (item: OfferItem) => void;
}

export function OfferSection({ 
  title, 
  items, 
  onSeeAll, 
  onCardPress,
  onAddPress 
}: OfferSectionProps) {
  return (
    <ThemedView style={styles.section}>
      <View style={styles.sectionHeader}>
        <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
        <TouchableOpacity onPress={onSeeAll} activeOpacity={0.7}>
          <ThemedText style={styles.seeAll}>Lihat Semua</ThemedText>
        </TouchableOpacity>
      </View>
      
      <FlatList
        horizontal
        data={items}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <OfferCard
            item={item}
            onPress={() => onCardPress?.(item)}
            onAddPress={() => onAddPress?.(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 16,
  },
  seeAll: {
    color: '#10B981',
    fontWeight: '600',
    fontSize: 13,
  },
  listContent: {
    paddingLeft: 20,
    paddingRight: 5,
  },
});
