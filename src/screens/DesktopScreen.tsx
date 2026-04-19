import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ImageBackground, StatusBar, Text, DeviceEventEmitter, Dimensions, Platform } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import Taskbar from '../components/Taskbar';
import Window from '../components/Window';
import WebAppWrapper from '../components/WebAppWrapper';
import AppInstaller from '../components/AppInstaller';
import LockScreen from '../components/LockScreen';
import FileExplorer from '../components/FileExplorer';
import PhotosApp from '../components/PhotosApp';
import HealthWidget from '../components/HealthWidget';
import CallUI from '../components/CallUI';
import { loadApps, AppConfig, saveWindowsLayout, loadWindowsLayout, WindowLayout } from '../utils/AppStore';

const { width, height } = Dimensions.get('window');

interface WindowState {
  id: string;
  title: string;
  type: 'webapp' | 'installer' | 'system';
  url?: string;
  systemType?: 'files' | 'photos' | 'health' | 'call';
  x?: number;
  y?: number;
}

const DesktopScreen = () => {
  const [apps, setApps] = useState<AppConfig[]>([]);
  const [openWindows, setOpenWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(true);
  const [layouts, setLayouts] = useState<WindowLayout[]>([]);

  // Cursor state
  const cursorX = useSharedValue(width / 2);
  const cursorY = useSharedValue(height / 2);

  const cursorStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: cursorX.value },
      { translateY: cursorY.value },
    ],
  }));

  useEffect(() => {
    refreshApps();
    loadLayouts();

    if (Platform.OS === 'web') return;

    const moveSub = DeviceEventEmitter.addListener('cursorMove', ({ dx, dy }: { dx: number, dy: number }) => {
      cursorX.value = Math.max(0, Math.min(width, cursorX.value + dx));
      cursorY.value = Math.max(0, Math.min(height, cursorY.value + dy));
    });

    const clickSub = DeviceEventEmitter.addListener('cursorClick', () => {
      console.log('Cursor Click at:', cursorX.value, cursorY.value);
    });

    return () => {
      moveSub.remove();
      clickSub.remove();
    };
  }, []);

  const loadLayouts = async () => {
    const loadedLayouts = await loadWindowsLayout();
    setLayouts(loadedLayouts);
  };

  const handleWindowLayoutChange = (id: string, x: number, y: number) => {
    setLayouts(prev => {
      const existing = prev.find(l => l.id === id);
      const updated = existing 
        ? prev.map(l => l.id === id ? { ...l, x, y } : l)
        : [...prev, { id, x, y, width: 0, height: 0 }];
      
      saveWindowsLayout(updated);
      return updated;
    });
  };

  const refreshApps = async () => {
    const loadedApps = await loadApps();
    setApps(loadedApps);
  };

  const handlePressWindow = (id: string) => {
    setActiveWindowId(id);
  };

  const handleCloseWindow = (id: string) => {
    setOpenWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const handleOpenSystemApp = (type: 'files' | 'photos' | 'health' | 'call') => {
    const id = `sys_${type}`;
    const existingWindow = openWindows.find(w => w.id === id);
    if (existingWindow) {
      setActiveWindowId(id);
      return;
    }

    let title = '';
    switch (type) {
      case 'files': title = 'Files'; break;
      case 'photos': title = 'Photos'; break;
      case 'health': title = 'Health'; break;
      case 'call': title = 'Phone'; break;
    }

    const layout = layouts.find(l => l.id === id);

    setOpenWindows(prev => [...prev, { id, title, type: 'system', systemType: type, x: layout?.x, y: layout?.y }]);
    setActiveWindowId(id);
  };

  const handleOpenApp = (app: AppConfig) => {
    const existingWindow = openWindows.find(w => w.id === app.id);
    if (existingWindow) {
      setActiveWindowId(app.id);
      return;
    }

    const layout = layouts.find(l => l.id === app.id);

    const newWindow: WindowState = {
      id: app.id,
      title: app.name,
      type: 'webapp',
      url: app.url,
      x: layout?.x,
      y: layout?.y,
    };

    setOpenWindows(prev => [...prev, newWindow]);
    setActiveWindowId(app.id);
  };

  const handleOpenInstaller = () => {
    const installerId = 'installer';
    const existingWindow = openWindows.find(w => w.id === installerId);
    if (existingWindow) {
      setActiveWindowId(installerId);
      return;
    }

    const newWindow: WindowState = {
      id: installerId,
      title: 'App Installer',
      type: 'installer',
    };

    setOpenWindows(prev => [...prev, newWindow]);
    setActiveWindowId(installerId);
  };

  const renderWindowContent = (win: WindowState) => {
    const isActive = activeWindowId === win.id;
    switch (win.type) {
      case 'webapp':
        return <WebAppWrapper url={win.url!} isActive={isActive} />;
      case 'installer':
        return (
          <AppInstaller
            onSuccess={() => {
              refreshApps();
              handleCloseWindow(win.id);
            }}
            onCancel={() => handleCloseWindow(win.id)}
          />
        );
      case 'system':
        switch (win.systemType) {
          case 'files': return <FileExplorer />;
          case 'photos': return <PhotosApp />;
          case 'health': return <HealthWidget />;
          case 'call': return <CallUI />;
        }
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" transparent backgroundColor="transparent" />
      {isLocked && <LockScreen onUnlock={() => setIsLocked(false)} />}
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070' }}
        style={styles.backgroundImage}
      >
        <View style={styles.windowArea}>
          {openWindows.map((win) => (
            <Window
              key={win.id}
              id={win.id}
              title={win.title}
              isActive={activeWindowId === win.id}
              onPress={handlePressWindow}
              onClose={handleCloseWindow}
              onLayoutChange={handleWindowLayoutChange}
              initialX={win.x}
              initialY={win.y}
            >
              {renderWindowContent(win)}
            </Window>
          ))}
          
          {openWindows.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Welcome to iOS Desktop</Text>
              <Text style={styles.emptySubtext}>Use the Taskbar to open apps</Text>
            </View>
          )}
        </View>
        <Taskbar
          apps={apps}
          onOpenApp={handleOpenApp}
          onOpenSystemApp={handleOpenSystemApp}
          onOpenInstaller={handleOpenInstaller}
        />
        {/* Custom Cursor */}
        <Animated.View style={[styles.cursor, cursorStyle]} />
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  windowArea: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  emptySubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginTop: 8,
  },
  cursor: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderWidth: 2,
    borderColor: '#fff',
    zIndex: 10000,
  },
});

export default DesktopScreen;
