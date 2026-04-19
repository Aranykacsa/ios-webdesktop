import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AppConfig {
  id: string;
  name: string;
  url: string;
  icon?: string;
}

const APPS_STORAGE_KEY = '@desktop_apps';

export const loadApps = async (): Promise<AppConfig[]> => {
  try {
    const appsJson = await AsyncStorage.getItem(APPS_STORAGE_KEY);
    return appsJson ? JSON.parse(appsJson) : [];
  } catch (error) {
    console.error('Failed to load apps:', error);
    return [];
  }
};

export const installApp = async (app: AppConfig): Promise<void> => {
  try {
    const currentApps = await loadApps();
    const updatedApps = [...currentApps, app];
    await AsyncStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(updatedApps));
  } catch (error) {
    console.error('Failed to install app:', error);
  }
};

export const uninstallApp = async (appId: string): Promise<void> => {
  try {
    const currentApps = await loadApps();
    const updatedApps = currentApps.filter(a => a.id !== appId);
    await AsyncStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(updatedApps));
  } catch (error) {
    console.error('Failed to uninstall app:', error);
  }
};

const WINDOWS_STATE_KEY = '@windows_state';

export interface WindowLayout {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export const saveWindowsLayout = async (layouts: WindowLayout[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(WINDOWS_STATE_KEY, JSON.stringify(layouts));
  } catch (error) {
    console.error('Failed to save windows layout:', error);
  }
};

export const loadWindowsLayout = async (): Promise<WindowLayout[]> => {
  try {
    const layoutsJson = await AsyncStorage.getItem(WINDOWS_STATE_KEY);
    return layoutsJson ? JSON.parse(layoutsJson) : [];
  } catch (error) {
    console.error('Failed to load windows layout:', error);
    return [];
  }
};
