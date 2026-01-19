import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  StatusBar,
  Platform,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { OrientationVisualizer } from './components/OrientationVisualizer';
import { OrientationControls } from './components/OrientationControls';
import { OrientationInfo } from './components/OrientationInfo';
import { Colors } from './constants/Colors';

export default function App() {
  const [orientation, setOrientation] = useState<ScreenOrientation.Orientation>(
    ScreenOrientation.Orientation.UNKNOWN
  );
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [currentLock, setCurrentLock] = useState<ScreenOrientation.OrientationLock | null>(null);
  const [screenDimensions, setScreenDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    loadOrientationInfo();
    setupOrientationListener();
    setupDimensionsListener();

    return () => {
      ScreenOrientation.removeOrientationChangeListeners();
      Dimensions.removeEventListener('change', handleDimensionsChange);
    };
  }, []);

  const loadOrientationInfo = async () => {
    try {
      const orientationInfo = await ScreenOrientation.getOrientationAsync();
      setOrientation(orientationInfo.orientation);

      const lockAsync = await ScreenOrientation.getOrientationLockAsync();
      setIsLocked(lockAsync !== ScreenOrientation.OrientationLock.UNKNOWN);
      setCurrentLock(lockAsync);
    } catch (error) {
      console.error('Orientation API error:', error);
    }
  };

  const setupOrientationListener = () => {
    ScreenOrientation.addOrientationChangeListener((event) => {
      setOrientation(event.orientationInfo.orientation);
    });
  };

  const setupDimensionsListener = () => {
    Dimensions.addEventListener('change', handleDimensionsChange);
  };

  const handleDimensionsChange = ({ window }: { window: { width: number; height: number } }) => {
    setScreenDimensions(window);
  };

  const handleLockPortrait = async () => {
    try {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
      setIsLocked(true);
      setCurrentLock(ScreenOrientation.OrientationLock.PORTRAIT);
    } catch (error) {
      console.error('Failed to lock portrait:', error);
    }
  };

  const handleLockLandscape = async () => {
    try {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      setIsLocked(true);
      setCurrentLock(ScreenOrientation.OrientationLock.LANDSCAPE);
    } catch (error) {
      console.error('Failed to lock landscape:', error);
    }
  };

  const handleUnlock = async () => {
    try {
      await ScreenOrientation.unlockAsync();
      setIsLocked(false);
      setCurrentLock(null);
    } catch (error) {
      console.error('Failed to unlock:', error);
    }
  };

  const handleRefresh = async () => {
    await loadOrientationInfo();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <MaterialIcons name="screen-rotation" size={32} color={Colors.primary} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Screen Orientation</Text>
            <Text style={styles.headerSubtitle}>Orientation control & monitoring</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
          <MaterialIcons name="refresh" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <OrientationVisualizer orientation={orientation} />

        <OrientationControls
          isLocked={isLocked}
          currentLock={currentLock}
          onLockPortrait={handleLockPortrait}
          onLockLandscape={handleLockLandscape}
          onUnlock={handleUnlock}
        />

        <OrientationInfo
          orientation={orientation}
          isLocked={isLocked}
          currentLock={currentLock}
        />

        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <MaterialIcons name="info" size={24} color={Colors.info} />
            <Text style={styles.infoTitle}>About Orientation</Text>
          </View>
          <Text style={styles.infoText}>
            Screen orientation control allows you to lock the device in portrait or landscape mode.
            This is useful for media apps, games, and reading applications that require a specific
            orientation.
          </Text>
          {Platform.OS === 'web' && (
            <View style={styles.webWarning}>
              <MaterialIcons name="warning" size={20} color={Colors.warning} />
              <Text style={styles.webWarningText}>
                Orientation API works best on physical devices. Test on iOS or Android for full
                functionality.
              </Text>
            </View>
          )}
          {Platform.OS === 'ios' && (
            <View style={styles.iosNote}>
              <MaterialIcons name="phone-iphone" size={20} color={Colors.info} />
              <Text style={styles.iosNoteText}>
                On iOS, orientation locking may require full-screen mode. Test with a development
                build for best results.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: `${Colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: `${Colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  webWarning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    backgroundColor: `${Colors.warning}15`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  webWarningText: {
    flex: 1,
    fontSize: 13,
    color: Colors.warning,
    lineHeight: 18,
    fontWeight: '500',
  },
  iosNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    backgroundColor: `${Colors.info}15`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.info,
  },
  iosNoteText: {
    flex: 1,
    fontSize: 13,
    color: Colors.info,
    lineHeight: 18,
    fontWeight: '500',
  },
});
