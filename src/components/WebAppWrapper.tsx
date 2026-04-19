import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { WebView } from 'react-native-webview';

interface WebAppWrapperProps {
  url: string;
  isActive: boolean;
}

const WebAppWrapper: React.FC<WebAppWrapperProps> = ({ url, isActive }) => {
  const [isFrozen, setIsFrozen] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (!isActive) {
      // Freeze after 5 minutes of inactivity
      timer = setTimeout(() => {
        setIsFrozen(true);
      }, 5 * 60 * 1000);
    } else {
      setIsFrozen(false);
    }

    return () => clearTimeout(timer);
  }, [isActive]);

  if (isFrozen) {
    return (
      <View style={styles.frozen}>
        <Text style={styles.frozenText}>App Frozen to save memory</Text>
        <Text style={styles.frozenSubtext}>Tap to reload</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#007AFF" />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loading: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  frozen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f7',
  },
  frozenText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1d1d1f',
  },
  frozenSubtext: {
    fontSize: 14,
    color: '#86868b',
    marginTop: 8,
  },
});

export default WebAppWrapper;
