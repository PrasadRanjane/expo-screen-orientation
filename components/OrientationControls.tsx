import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import * as ScreenOrientation from 'expo-screen-orientation';

interface OrientationControlsProps {
  isLocked: boolean;
  currentLock: ScreenOrientation.OrientationLock | null;
  onLockPortrait: () => void;
  onLockLandscape: () => void;
  onUnlock: () => void;
}

export const OrientationControls: React.FC<OrientationControlsProps> = ({
  isLocked,
  currentLock,
  onLockPortrait,
  onLockLandscape,
  onUnlock,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="screen-lock-rotation" size={24} color={Colors.primary} />
        <Text style={styles.title}>Orientation Lock</Text>
      </View>

      <View style={styles.statusContainer}>
        <View style={styles.statusRow}>
          <MaterialIcons
            name={isLocked ? 'lock' : 'lock-open'}
            size={20}
            color={isLocked ? Colors.success : Colors.textSecondary}
          />
          <Text style={styles.statusText}>
            {isLocked ? 'Locked' : 'Unlocked'}
          </Text>
          {isLocked && currentLock && (
            <Text style={styles.lockType}>
              ({getLockLabel(currentLock)})
            </Text>
          )}
        </View>
      </View>

      <View style={styles.controlsGrid}>
        <TouchableOpacity
          style={[
            styles.controlButton,
            isLocked && currentLock === ScreenOrientation.OrientationLock.PORTRAIT && styles.controlButtonActive,
          ]}
          onPress={onLockPortrait}
        >
          <MaterialIcons
            name="stay-current-portrait"
            size={28}
            color={
              isLocked && currentLock === ScreenOrientation.OrientationLock.PORTRAIT
                ? Colors.text
                : Colors.primary
            }
          />
          <Text
            style={[
              styles.controlButtonText,
              isLocked && currentLock === ScreenOrientation.OrientationLock.PORTRAIT && styles.controlButtonTextActive,
            ]}
          >
            Portrait
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.controlButton,
            isLocked && currentLock === ScreenOrientation.OrientationLock.LANDSCAPE && styles.controlButtonActive,
          ]}
          onPress={onLockLandscape}
        >
          <MaterialIcons
            name="stay-current-landscape"
            size={28}
            color={
              isLocked && currentLock === ScreenOrientation.OrientationLock.LANDSCAPE
                ? Colors.text
                : Colors.secondary
            }
          />
          <Text
            style={[
              styles.controlButtonText,
              isLocked && currentLock === ScreenOrientation.OrientationLock.LANDSCAPE && styles.controlButtonTextActive,
            ]}
          >
            Landscape
          </Text>
        </TouchableOpacity>
      </View>

      {isLocked && (
        <TouchableOpacity style={styles.unlockButton} onPress={onUnlock}>
          <MaterialIcons name="lock-open" size={20} color={Colors.text} />
          <Text style={styles.unlockButtonText}>Unlock Orientation</Text>
        </TouchableOpacity>
      )}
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
  statusContainer: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  lockType: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  controlsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  controlButton: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    minHeight: 120,
  },
  controlButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 8,
  },
  controlButtonTextActive: {
    color: Colors.text,
  },
  unlockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  unlockButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
});
