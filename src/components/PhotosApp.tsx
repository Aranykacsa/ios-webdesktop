import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Image, FlatList, Dimensions, ActivityIndicator, Platform } from 'react-native';
import { CameraRoll, PhotoIdentifier } from '@react-native-camera-roll/camera-roll';

const { width } = Dimensions.get('window');

const PhotosApp = () => {
  const [photos, setPhotos] = useState<PhotoIdentifier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (Platform.OS === 'web') {
      setLoading(false);
      return;
    }
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const result = await CameraRoll.getPhotos({
        first: 50,
        assetType: 'Photos',
      });
      setPhotos(result.edges);
    } catch (error) {
      console.error('Failed to load photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: PhotoIdentifier }) => (
    <Image
      source={{ uri: item.node.image.uri }}
      style={styles.image}
    />
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={photos}
        renderItem={renderItem}
        keyExtractor={(item) => item.node.image.uri}
        numColumns={3}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 2,
  },
  image: {
    width: (width * 0.7) / 3 - 4,
    height: (width * 0.7) / 3 - 4,
    margin: 2,
    borderRadius: 4,
  },
});

export default PhotosApp;
