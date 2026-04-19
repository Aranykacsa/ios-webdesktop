📱 iOS Desktop Environment (React Native) - Master Implementation Plan

This document is the complete, end-to-end blueprint for building a custom "Desktop OS" for the iPhone. Because Apple does not provide a native desktop mode (like Samsung DeX), this app projects a custom React Native UI onto an external monitor when plugged into a docking station, bypassing iOS restrictions using custom WebViews and Native APIs.

⚠️ The Golden Rules & Limitations of iOS

Before writing any code, understand the unchangeable rules of the iOS sandbox:

No Embedding Native Apps: You cannot open the real Spotify, Safari, or Messages app inside your custom floating windows. Your windows must use Web Apps (PWAs) via <WebView>.

Deep Linking Kick-Outs: You can put native apps in your taskbar, but clicking them via URL schemes (mobilenotes://) will open them full-screen on the device, abandoning your custom desktop.

No Background Root Terminal: You cannot run a local Linux/macOS terminal. You must use a web-based terminal (like Codespaces) or an SSH client connected to a remote server.

Phase 1: Automated Launch Trigger (No-Code Setup)

Goal: Make the app launch automatically the exact second you place the phone on the dock.

[ ] 1. Buy an NFC Tag: Get a cheap NFC sticker and place it on your physical docking station.

[ ] 2. Setup Apple Shortcuts:

Open the Shortcuts App -> Automation -> Create Personal Automation.

Trigger: NFC -> Scan the sticker.

Action: Open App -> Select your custom Desktop App.

Result: Docking the phone instantly triggers the desktop environment without touching the screen.

Phase 2: Project Setup & Dependencies

Goal: Initialize the React Native environment. (Use Bare Workflow, NOT Expo Go, because custom Swift code is required for the external monitor).

[ ] 1. Initialize: npx react-native@latest init iOSDesktop

[ ] 2. UI & Core Libraries: npm install react-native-webview @react-native-async-storage/async-storage react-native-gesture-handler react-native-reanimated @react-native-community/blur

[ ] 3. Apple Ecosystem Native Bridges:
npm install react-native-biometrics @react-native-camera-roll/camera-roll react-native-document-picker react-native-health @react-native-clipboard/clipboard react-native-callkeep

[ ] 4. Link iOS Pods: cd ios && pod install

Phase 3: UI/UX Architecture (macOS / HIG Style)

Goal: Make the environment look and feel like a real Apple OS.

[ ] 1. Translucency & Glass: Use <BlurView blurType="dark" blurAmount={10} /> for the Taskbar and Window Header components.

[ ] 2. Depth via Shadows: Active windows should have distinct drop shadows (shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3). Inactive windows should flatten out.

[ ] 3. Typography: Use fontFamily: 'System' to inherit Apple's San Francisco font. Use bold weights for window titles and regular for app text.

Phase 4: Core Desktop & Window Manager

Goal: Build the static desktop UI, the taskbar, and the draggable window mechanics.

[ ] 1. Desktop Screen (DesktopScreen.js): Implement a full-screen ImageBackground holding the Taskbar and Window Area.

[ ] 2. Window State: Use const [openWindows, setOpenWindows] = useState([]) and const [activeWindow, setActiveWindow] = useState(null) to manage Z-indexing.

[ ] 3. Draggable Windows (components/Window.js): Wrap your window UI in PanGestureHandler and use useAnimatedGestureHandler to smoothly update X/Y coordinates based on trackpad/touch movement.

Phase 5: The "App Store" (Dynamic App Installer)

Goal: Allow users to "install" web apps to the taskbar dynamically.

[ ] 1. Storage Manager (utils/AppStore.js): Write functions using AsyncStorage to loadApps() and installApp(appConfig).

[ ] 2. Generic Web App Wrapper: Build a component that accepts a URL prop and renders <WebView source={{ uri: url }} />.

[ ] 3. Installer UI: Build an in-app form where the user types an App Name (e.g., "VS Code") and a URL (e.g., "https://vscode.dev"). Upon saving, it adds the icon to the Taskbar.

Phase 6: Apple Ecosystem System Apps

Goal: Build system apps that pull real data from the iPhone to bypass sandboxing limits.

[ ] 1. Lock Screen (Face ID): Use ReactNativeBiometrics. Prompt for Face ID before showing the desktop UI. If failed, render a blurred overlay.

[ ] 2. File Explorer (iCloud): Use react-native-document-picker to open a window that can read/write files to the user's real iCloud Drive.

[ ] 3. Photos App: Use CameraRoll.getPhotos() to fetch the user's actual iOS camera roll and display it in a custom floating masonry grid.

[ ] 4. Health Widget: Fetch data via react-native-health to display live step counts or heart rate from the user's Apple Watch on the desktop.

[ ] 5. Universal Clipboard: Use @react-native-clipboard/clipboard. Anything copied on a Macbook can be pasted natively into the React Native desktop.

[ ] 6. In-Call UI (CallKit): Initialize RNCallKeep. When a real cellular/FaceTime call comes in, display a floating desktop window with Caller ID and large Mute/End Call buttons.

Phase 7: External Monitor Projection (The Swift Bridge)

Goal: Force iOS to project the React Native UI onto the monitor.
(Requires Xcode)

[ ] 1. Enable Multiple Scenes: In Info.plist, configure the Application Scene Manifest. Enable multiple windows and add UISceneSessionRoleExternalDisplay.

[ ] 2. External Scene Delegate (ExternalSceneDelegate.swift): Implement UIWindowSceneDelegate. iOS triggers this automatically when a monitor is plugged in.

[ ] 3. Render React Native on Monitor: Inside the Delegate, create a new UIWindow for the external screen. Initialize an RCTRootView pointing to your DesktopScreen JavaScript component, and set it as the root view controller.

Phase 8: The Hardware Peripherals Reality (CRITICAL)

Goal: Understand and engineer around how iOS handles keyboards and mice on a dock.

The Keyboard

Status: Works flawlessly.

Action: Plug a USB/Bluetooth keyboard into the dock. iOS natively passes keystrokes to your <WebView> apps (VS Code, Terminal).

The Mouse Problem

The Limitation: iPhone does not support a true external mouse cursor. If you plug in a mouse, iOS turns on "AssistiveTouch" (a big circular cursor), but Apple strictly traps this cursor on the phone's screen. You cannot drag a physical mouse onto the external monitor.

The Workaround - "Virtual Trackpad" (Mandatory Implementation): - Instead of a physical mouse, the app running on the iPhone screen becomes a giant black trackpad UI.

The user slides their finger on the iPhone screen.

React Native captures these X/Y pan gestures and moves a fake, custom <Image source={cursorIcon} /> component around on the external monitor's UI.

Tapping the phone screen triggers a "click" event at the fake cursor's coordinates on the monitor.

Phase 9: Performance & Memory Management

Goal: Prevent the iPhone from force-closing the app due to RAM limits.

[ ] 1. Background Freezing: iOS will crash your app if 5 heavy WebViews (VS Code, Figma, YouTube) are running at once. Implement a system that unmounts <WebView> components if a window is hidden or inactive for >5 minutes. Save the URL to local state and reload it when the user clicks the window again.

[ ] 2. State Persistence: Use a debouncer to save the X, Y, Width, and Height of all open windows to AsyncStorage. If the user unplugs the phone and plugs it back in, restore the exact desktop layout automatically.
