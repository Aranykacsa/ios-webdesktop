import React from 'react';
import { StyleSheet, View, Dimensions, Platform, TouchableOpacity, Text } from 'react-native';
import { AppConfig } from '../utils/AppStore';

const { width } = Dimensions.get('window');

interface TaskbarProps {
  apps: AppConfig[];
  onOpenApp: (app: AppConfig) => void;
  onOpenSystemApp: (type: 'files' | 'photos' | 'health' | 'call') => void;
  onOpenInstaller: () => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ apps, onOpenApp, onOpenSystemApp, onOpenInstaller }) => {
  const renderBackground = () => {
    if (Platform.OS === 'ios') {
      const { BlurView } = require('@react-native-community/blur');
      return (
        <BlurView
          style={styles.blurContainer}
          blurType="dark"
          blurAmount={20}
          reducedTransparencyFallbackColor="black"
        />
      );
    }
    return <View style={[styles.blurContainer, { backgroundColor: 'rgba(0,0,0,0.8)' }]} />;
  };

  return (
    <View style={styles.container}>
      {renderBackground()}
      <View style={styles.dock}>
        <TouchableOpacity style={styles.appIcon} onPress={() => onOpenSystemApp('files')}>
          <View style={[styles.iconPlaceholder, { backgroundColor: '#007AFF' }]}>
            <Text style={[styles.iconLetter, { color: '#fff' }]}>📁</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.appIcon} onPress={() => onOpenSystemApp('photos')}>
          <View style={[styles.iconPlaceholder, { backgroundColor: '#FFD60A' }]}>
            <Text style={[styles.iconLetter, { color: '#fff' }]}>🖼️</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.appIcon} onPress={() => onOpenSystemApp('health')}>
          <View style={[styles.iconPlaceholder, { backgroundColor: '#FF3B30' }]}>
            <Text style={[styles.iconLetter, { color: '#fff' }]}>❤️</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.appIcon} onPress={() => onOpenSystemApp('call')}>
          <View style={[styles.iconPlaceholder, { backgroundColor: '#34C759' }]}>
            <Text style={[styles.iconLetter, { color: '#fff' }]}>📞</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.separator} />

        {apps.map((app) => (
          <TouchableOpacity
            key={app.id}
            style={styles.appIcon}
            onPress={() => onOpenApp(app)}
          >
            <View style={styles.iconPlaceholder}>
              <Text style={styles.iconLetter}>{app.name.charAt(0).toUpperCase()}</Text>
            </View>
          </TouchableOpacity>
        ))}
        
        <View style={styles.separator} />

        <TouchableOpacity style={styles.appIcon} onPress={onOpenInstaller}>
          <View style={[styles.iconPlaceholder, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <Text style={[styles.iconLetter, { color: '#fff' }]}>+</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    width: width * 0.9,
    height: 70,
    alignSelf: 'center',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  blurContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 10,
    gap: 12,
  },
  appIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  iconLetter: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  separator: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: 4,
  },
});

export default Taskbar;
