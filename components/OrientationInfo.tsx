import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import * as ScreenOrientation from 'expo-screen-orientation';

interface OrientationInfoProps {
  orientation: ScreenOrientation.Orientation;
  isLocked: boolean;
  currentLock: ScreenOrientation.OrientationLock | null;
}

export const OrientationInfo: React.FC<OrientationInfoProps> = ({
  orientation,
  isLocked,
  currentLock,
}) => {
  const { width, height } = Dimensions.get('window');
  const isPortrait = width < height;

  const getOrientationDetails = () => {
    switch (orientation) {
      case ScreenOrientation.Orientation.PORTRAIT_UP:
        return { label: 'Portrait Up', angle: '0°', color: Colors.portrait };
      case ScreenOrientation.Orientation.PORTRAIT_DOWN:
        return { label: 'Portrait Down', angle: '180°', color: Colors.portrait };
      case ScreenOrientation.Orientation.LANDSCAPE_LEFT:
        return { label: 'Landscape Left', angle: '90°', color: Colors.landscape };
      case ScreenOrientation.Orientation.LANDSCAPE_RIGHT:
        return { label: 'Landscape Right', angle: '270°', color: Colors.landscape };
      default:
        return { label: 'Unknown', angle: '-', color: Colors.unknown };
    }
  };

  const details = getOrientationDetails();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="info" size={24} color={Colors.info} />
        <Text style={styles.title}>Orientation Information</Text>
      </View>

      <View style={styles.infoGrid}>
        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <MaterialIcons name="screen-rotation" size={20} color={Colors.primary} />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Current Orientation</Text>
            <Text style={[styles.infoValue, { color: details.color }]}>
              {details.label}
            </Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <MaterialIcons name="rotate-right" size={20} color={Colors.secondary} />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Rotation Angle</Text>
            <Text style={styles.infoValue}>{details.angle}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <MaterialIcons name="aspect-ratio" size={20} color={Colors.accent} />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Screen Dimensions</Text>
            <Text style={styles.infoValue}>
              {width} × {height}
            </Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <MaterialIcons
              name={isPortrait ? 'stay-current-portrait' : 'stay-current-landscape'}
              size={20}
              color={isPortrait ? Colors.portrait : Colors.landscape}
            />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Aspect Ratio</Text>
            <Text style={styles.infoValue}>
              {isPortrait ? 'Portrait' : 'Landscape'}
            </Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <MaterialIcons
              name={isLocked ? 'lock' : 'lock-open'}
              size={20}
              color={isLocked ? Colors.success : Colors.textSecondary}
            />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Lock Status</Text>
            <Text style={[styles.infoValue, { color: isLocked ? Colors.success : Colors.textSecondary }]}>
              {isLocked ? 'Locked' : 'Unlocked'}
            </Text>
          </View>
        </View>

        {isLocked && currentLock && (
          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <MaterialIcons name="settings" size={20} color={Colors.warning} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Lock Type</Text>
              <Text style={styles.infoValue}>
                {getLockLabel(currentLock)}
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const getLockLabel = (lock: ScreenOrientation.OrientationLock): string => {
  switch (lock) {
    case ScreenOrientation.OrientationLock.PORTRAIT:
      return 'Portrait';
    case ScreenOrientation.OrientationLock.LANDSCAPE:
      return 'Landscape';
    case ScreenOrientation.OrientationLock.PORTRAIT_UP:
      return 'Portrait Up';
    case ScreenOrientation.OrientationLock.PORTRAIT_DOWN:
      return 'Portrait Down';
    case ScreenOrientation.OrientationLock.LANDSCAPE_LEFT:
      return 'Landscape Left';
    case ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT:
      return 'Landscape Right';
    default:
      return 'Unknown';
  }
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  infoGrid: {
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: `${Colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
});
