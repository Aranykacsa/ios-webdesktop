import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DesktopScreen from './src/screens/DesktopScreen';
import TrackpadScreen from './src/screens/TrackpadScreen';

interface AppProps {
  isExternal?: boolean;
}

function App({ isExternal }: AppProps): React.JSX.Element {
  return (
    <GestureHandlerRootView style={styles.container}>
      {isExternal ? <DesktopScreen /> : <TrackpadScreen />}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
