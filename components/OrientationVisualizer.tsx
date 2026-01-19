import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import * as ScreenOrientation from 'expo-screen-orientation';

interface OrientationVisualizerProps {
  orientation: ScreenOrientation.Orientation;
}

export const OrientationVisualizer: React.FC<OrientationVisualizerProps> = ({
  orientation,
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const { width, height } = Dimensions.get('window');

  const isPortrait = 
    orientation === ScreenOrientation.Orientation.PORTRAIT_UP ||
    orientation === ScreenOrientation.Orientation.PORTRAIT_DOWN;

  const isLandscape =
    orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
    orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(rotateAnim, {
        toValue: isLandscape ? 90 : 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [orientation, rotateAnim, scaleAnim, isLandscape]);

  const getOrientationLabel = () => {
    switch (orientation) {
      case ScreenOrientation.Orientation.PORTRAIT_UP:
        return 'Portrait Up';
      case ScreenOrientation.Orientation.PORTRAIT_DOWN:
        return 'Portrait Down';
      case ScreenOrientation.Orientation.LANDSCAPE_LEFT:
        return 'Landscape Left';
      case ScreenOrientation.Orientation.LANDSCAPE_RIGHT:
        return 'Landscape Right';
      default:
        return 'Unknown';
    }
  };

  const getOrientationColor = () => {
    if (isPortrait) return Colors.portrait;
    if (isLandscape) return Colors.landscape;
    return Colors.unknown;
  };

  const getOrientationIcon = () => {
    if (isPortrait) return 'stay-current-portrait';
    if (isLandscape) return 'stay-current-landscape';
    return 'screen-rotation';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Current Orientation</Text>
      <View style={styles.visualizerContainer}>
        <Animated.View
          style={[
            styles.deviceContainer,
            {
              transform: [
                { rotate: rotateAnim },
                { scale: scaleAnim },
              ],
            },
          ]}
        >
          <View style={[styles.device, { backgroundColor: getOrientationColor() }]}>
            <MaterialIcons
              name={getOrientationIcon() as any}
              size={60}
              color={Colors.text}
            />
          </View>
        </Animated.View>
        <View style={styles.infoContainer}>
          <Text style={[styles.orientationLabel, { color: getOrientationColor() }]}>
            {getOrientationLabel()}
          </Text>
          <Text style={styles.dimensions}>
            {width} × {height}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
    fontWeight: '500',
  },
  visualizerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  device: {
    width: 120,
    height: 180,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  infoContainer: {
    alignItems: 'center',
  },
  orientationLabel: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  dimensions: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
