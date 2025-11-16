import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

interface RobustImageProps {
  uri: string;
  style?: any;
  contentFit?: 'cover' | 'contain' | 'fill' | 'scale-down';
  transition?: number;
  onError?: (error: any) => void;
}

export function RobustImage({
  uri,
  style,
  contentFit = 'contain',
  transition = 300,
  onError,
}: RobustImageProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoadEnd = () => {
    setLoading(false);
  };

  const handleError = (err: any) => {
    console.log('Image error for URI:', uri, err);
    setError(true);
    setLoading(false);
    onError?.(err);
  };

  if (error) {
    return (
      <View style={[styles.errorContainer, style]}>
        <Ionicons name="image-outline" size={32} color="#9CA3AF" />
      </View>
    );
  }

  return (
    <>
      {loading && (
        <View style={[styles.loadingContainer, style]}>
          <ActivityIndicator size="small" color="#10B981" />
        </View>
      )}
      <Image
        source={{ uri }}
        style={[style, { opacity: loading ? 0 : 1 }]}
        contentFit={contentFit}
        transition={transition}
        onLoad={handleLoadEnd}
        onError={handleError}
      />
    </>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
});
