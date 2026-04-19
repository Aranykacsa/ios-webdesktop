import React from 'react';
import { StyleSheet, View, Text, DeviceEventEmitter, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const TrackpadScreen = () => {
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      DeviceEventEmitter.emit('cursorMove', {
        dx: event.changeX,
        dy: event.changeY,
      });
    });

  const tapGesture = Gesture.Tap()
    .onEnd(() => {
      DeviceEventEmitter.emit('cursorClick');
    });

  const composedGesture = Gesture.Exclusive(panGesture, tapGesture);

  return (
    <View style={styles.container}>
      <GestureDetector gesture={composedGesture}>
        <View style={styles.trackpad}>
          <Text style={styles.hint}>Slide to move cursor</Text>
          <Text style={styles.hint}>Tap to click</Text>
        </View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  trackpad: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hint: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 18,
    marginBottom: 10,
  },
});

export default TrackpadScreen;
