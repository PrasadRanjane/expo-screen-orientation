# Expo Screen Orientation - Orientation Control

A professional React Native app demonstrating screen orientation control using `expo-screen-orientation`. Lock/unlock orientation, detect current orientation, and monitor orientation changes in real-time.

## Features

- ✅ **Orientation Detection** - Get current device orientation
- ✅ **Orientation Locking** - Lock to portrait or landscape mode
- ✅ **Orientation Unlocking** - Unlock to allow free rotation
- ✅ **Real-time Monitoring** - Listen to orientation change events
- ✅ **Visual Feedback** - Animated orientation visualizer
- ✅ **Screen Dimensions** - Display current screen size
- ✅ **Modern UI** - Beautiful dark theme with smooth animations

## Installation

```bash
npx expo install expo-screen-orientation @expo/vector-icons
```

## Usage

### Basic Orientation Detection

```tsx
import * as ScreenOrientation from 'expo-screen-orientation';

const orientationInfo = await ScreenOrientation.getOrientationAsync();
console.log('Current orientation:', orientationInfo.orientation);
```

### Lock Orientation

```tsx
await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
```

### Unlock Orientation

```tsx
await ScreenOrientation.unlockAsync();
```

### Listen to Orientation Changes

```tsx
const subscription = ScreenOrientation.addOrientationChangeListener((event) => {
  console.log('Orientation changed:', event.orientationInfo.orientation);
});

subscription.remove();
```

### Get Current Lock Status

```tsx
const lockStatus = await ScreenOrientation.getOrientationLockAsync();
console.log('Current lock:', lockStatus);
```

## API Reference

### Methods

- `getOrientationAsync()` - Get current device orientation
- `lockAsync(lock)` - Lock orientation to specified mode
- `unlockAsync()` - Unlock orientation (allow free rotation)
- `getOrientationLockAsync()` - Get current orientation lock status
- `addOrientationChangeListener(callback)` - Listen to orientation changes
- `removeOrientationChangeListeners()` - Remove all orientation listeners

### Orientation Types

- `PORTRAIT_UP` - Portrait orientation (0°)
- `PORTRAIT_DOWN` - Upside down portrait (180°)
- `LANDSCAPE_LEFT` - Landscape left (90°)
- `LANDSCAPE_RIGHT` - Landscape right (270°)
- `UNKNOWN` - Unknown orientation

### Lock Types

- `PORTRAIT` - Lock to portrait mode
- `LANDSCAPE` - Lock to landscape mode
- `PORTRAIT_UP` - Lock to portrait up only
- `PORTRAIT_DOWN` - Lock to portrait down only
- `LANDSCAPE_LEFT` - Lock to landscape left only
- `LANDSCAPE_RIGHT` - Lock to landscape right only
- `UNKNOWN` - No lock (unlocked)

## Components

### OrientationVisualizer

Animated visual representation of current orientation.

```tsx
<OrientationVisualizer orientation={orientation} />
```

### OrientationControls

Lock/unlock controls for orientation management.

```tsx
<OrientationControls
  isLocked={isLocked}
  currentLock={currentLock}
  onLockPortrait={handleLockPortrait}
  onLockLandscape={handleLockLandscape}
  onUnlock={handleUnlock}
/>
```

### OrientationInfo

Display detailed orientation information.

```tsx
<OrientationInfo
  orientation={orientation}
  isLocked={isLocked}
  currentLock={currentLock}
/>
```

## Platform Considerations

### iOS
- Requires `requireFullScreen: true` in `app.json` for proper locking
- May require development build for full functionality
- Split-view multitasking on iPad can affect orientation behavior

### Android
- Works well on both emulator and physical device
- Orientation changes are smooth and responsive

### Web
- Limited support for orientation locking
- Best tested on physical devices

## Configuration

Add to your `app.json`:

```json
{
  "expo": {
    "orientation": "default",
    "ios": {
      "requireFullScreen": true
    },
    "plugins": [
      [
        "expo-screen-orientation",
        {
          "initialOrientation": "DEFAULT"
        }
      ]
    ]
  }
}
```

## Use Cases

- **Media Apps** - Lock landscape for video playback
- **Games** - Control orientation for gameplay
- **Reading Apps** - Lock portrait for reading
- **Camera Apps** - Maintain orientation during capture
- **Presentations** - Lock to specific orientation

## Try It

[Open in Expo Snack](https://snack.expo.dev/@prasadranjane/expo-screen-orientation)

## License

MIT
