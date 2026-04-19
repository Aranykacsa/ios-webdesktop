import React from 'react';
import { StyleSheet, View, Text, Platform, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width, height } = Dimensions.get('window');

interface WindowProps {
  title: string;
  id: string;
  children: React.ReactNode;
  isActive: boolean;
  onPress: (id: string) => void;
  onClose: (id: string) => void;
  onLayoutChange?: (id: string, x: number, y: number) => void;
  initialX?: number;
  initialY?: number;
}

const Window: React.FC<WindowProps> = ({
  title,
  id,
  children,
  isActive,
  onPress,
  onClose,
  onLayoutChange,
  initialX = 50,
  initialY = 50,
}) => {
  const translateX = useSharedValue(initialX);
  const translateY = useSharedValue(initialY);
  const contextX = useSharedValue(0);
  const contextY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onStart(() => {
      contextX.value = translateX.value;
      contextY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = contextX.value + event.translationX;
      translateY.value = contextY.value + event.translationY;
    })
    .onEnd(() => {
      if (onLayoutChange) {
        runOnJS(onLayoutChange)(id, translateX.value, translateY.value);
      }
    })
    .runOnJS(true)
    .onBegin(() => {
        onPress(id);
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
      zIndex: isActive ? 100 : 1,
      shadowOpacity: withSpring(isActive ? 0.4 : 0.1),
    };
  });

  const renderHeaderBackground = () => {
    if (Platform.OS === 'ios') {
      const { BlurView } = require('@react-native-community/blur');
      return <BlurView style={styles.blur} blurType="light" blurAmount={10} />;
    }
    return <View style={[styles.blur, { backgroundColor: '#f0f0f0' }]} />;
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={styles.header}>
          {renderHeaderBackground()}
          <View style={styles.headerContent}>
            <View style={styles.controls}>
              <TouchableOpacity onPress={() => onClose(id)} style={[styles.button, { backgroundColor: '#FF5F56' }]} />
              <View style={[styles.button, { backgroundColor: '#FFBD2E' }]} />
              <View style={[styles.button, { backgroundColor: '#27C93F' }]} />
            </View>
            <Text style={styles.title}>{title}</Text>
          </View>
        </View>
        <View style={styles.content}>
          {children}
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width * 0.7,
    height: height * 0.6,
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    height: 36,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  blur: {
    ...StyleSheet.absoluteFillObject,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  controls: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginRight: 40, // offset controls
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default Window;
