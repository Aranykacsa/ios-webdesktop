# 🛠️ Setup & Development Guide

This guide details how to set up the development environment, install dependencies, and run the project across various platforms.

## Prerequisites
- **Node.js:** v18 or higher.
- **Yarn / NPM:** Latest version.
- **Xcode:** For iOS development (macOS required).
- **Android Studio:** For Android development.

## 🚀 Getting Started

### 1. Install Dependencies
Run the following command from the project root:
```bash
npm install
```

### 2. iOS Specific Setup
If you're on a Mac and developing for iOS:
```bash
cd ios
pod install
cd ..
```

## 🖥️ Running the Project

### Web Development (Fastest iteration)
Develop the desktop UI in a browser:
```bash
npm run web
```
This starts the Webpack Dev Server and opens the UI in your default browser.

### iOS Development
Run on an iOS Simulator:
```bash
npx react-native run-ios
```
To test on a physical device (required for External Monitor features), open `ios/iOSDesktop.xcworkspace` in Xcode, configure your Signing & Capabilities, and run it.

### Android Development
Run on an Android Emulator or device:
```bash
npx react-native run-android
```

## ➕ Adding New Apps

### Installing Web Apps
The desktop includes a built-in "App Installer." Open it from the taskbar, provide a name (e.g., "VS Code") and a URL (e.g., "https://vscode.dev"), and save it. It will persist in your taskbar.

### Adding System Apps
To add a new native-integrated system app:
1. Create a component in `src/components/YourApp.tsx`.
2. Add a new entry to the `type` property in `WindowState` within `DesktopScreen.tsx`.
3. Update `handleOpenSystemApp` in `DesktopScreen.tsx` to handle your new app type.

## 🧪 Testing
Run the test suite:
```bash
npm test
```
The project uses Jest and React Test Renderer for unit and component testing.
