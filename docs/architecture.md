# 🏛️ Architecture Overview

The iOS Desktop environment is built using React Native and is designed to project a custom "OS-like" interface onto an external monitor. It bypasses traditional iOS limitations by creating a multi-window manager within a single application.

## Core Components

### 1. Window Manager (`src/components/Window.tsx`)
- **Draggable UI:** Uses `react-native-gesture-handler` and `react-native-reanimated` for smooth, 60fps window movement.
- **Z-Indexing:** Dynamically manages the `zIndex` of windows to ensure the active window is always on top.
- **Visuals:** Implements glassmorphism using `@react-native-community/blur` on iOS and fallback styles for other platforms.

### 2. Desktop Screen (`src/screens/DesktopScreen.tsx`)
- **The Orchestrator:** Manages the overall state of the desktop, including open windows, active apps, and the "virtual trackpad" cursor.
- **Multi-App Support:** Can render multiple `<WebView>` instances (for web apps) and native system components (Files, Photos, Health) simultaneously.

### 3. Virtual Trackpad & Cursor
- **The Challenge:** iOS restricts physical mouse cursors on external monitors.
- **The Solution:** The iPhone screen acts as a trackpad. Finger movements are captured and emitted via `DeviceEventEmitter`, which the `DesktopScreen` uses to move a custom cursor overlay on the external monitor.

## App Ecosystem

### Web Apps (`src/components/WebAppWrapper.tsx`)
- Encapsulates a `<WebView>` to run PWAs like VS Code, Spotify, or Google Docs.
- Provides a bridge for passing events between the desktop and the web content.

### System Apps
- **File Explorer:** Interfaces with iCloud Drive using `react-native-document-picker`.
- **Photos:** Pulls real device data via `@react-native-camera-roll/camera-roll`.
- **Health:** Displays live metrics using `react-native-health`.
- **Call UI:** Integrated with `RNCallKeep` for a desktop-native calling experience.

## Data & Persistence (`src/utils/AppStore.ts`)
- **Storage:** Uses `@react-native-async-storage/async-storage` to persist:
  - Installed web apps.
  - Window positions and sizes (restored upon re-docking).
  - User preferences.

## Hardware Bridge (iOS Native)
- **External Display:** Configured via `UISceneSessionRoleExternalDisplay` in `Info.plist`.
- **Scene Delegate:** A custom Swift bridge (`ExternalSceneDelegate.swift`) detects the monitor and renders the `DesktopScreen` root view exclusively on the external display while keeping the trackpad UI on the phone.
