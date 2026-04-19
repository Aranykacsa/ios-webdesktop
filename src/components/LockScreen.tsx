import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ImageBackground, Platform } from 'react-native';

const LockScreen: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [error, setError] = useState<string | null>(null);

  const authenticate = async () => {
    if (Platform.OS === 'web') {
      onUnlock();
      return;
    }
    try {
      const ReactNativeBiometrics = require('react-native-biometrics').default;
      const BiometryTypes = require('react-native-biometrics').BiometryTypes;
      const rnBiometrics = new ReactNativeBiometrics();
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();

      if (available) {
        const { success } = await rnBiometrics.simplePrompt({
          promptMessage: `Unlock with ${biometryType === BiometryTypes.FaceID ? 'Face ID' : 'Touch ID'}`,
        });

        if (success) {
          onUnlock();
        } else {
          setError('Authentication failed');
        }
      } else {
        onUnlock();
      }
    } catch (err) {
      console.error('Biometrics error:', err);
      onUnlock();
    }
  };

  useEffect(() => {
    authenticate();
  }, []);

  // Safe BlurView for web
  const BlurOverlay = () => {
    if (Platform.OS === 'ios') {
        const { BlurView } = require('@react-native-community/blur');
        return <BlurView blurType="dark" blurAmount={30} style={StyleSheet.absoluteFill} />;
    }
    return <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.7)' }]} />;
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070' }}
        style={styles.backgroundImage}
      >
        <BlurOverlay />
        <View style={styles.content}>
          <View style={styles.lockIconContainer}>
            <Text style={styles.lockIcon}>🔒</Text>
          </View>
          <Text style={styles.title}>Desktop Locked</Text>
          {error && <Text style={styles.errorText}>{error}</Text>}
          <TouchableOpacity style={styles.button} onPress={authenticate}>
            <Text style={styles.buttonText}>Unlock</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    padding: 40,
  },
  lockIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  lockIcon: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 40,
  },
  errorText: {
    color: '#FF3B30',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default LockScreen;
