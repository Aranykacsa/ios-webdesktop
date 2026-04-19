import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { installApp, AppConfig } from '../utils/AppStore';

interface AppInstallerProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const AppInstaller: React.FC<AppInstallerProps> = ({ onSuccess, onCancel }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const handleInstall = async () => {
    if (!name || !url) {
      Alert.alert('Error', 'Please fill in both name and URL');
      return;
    }

    const newApp: AppConfig = {
      id: Date.now().toString(),
      name,
      url: url.startsWith('http') ? url : `https://${url}`,
    };

    await installApp(newApp);
    Alert.alert('Success', `${name} has been installed to your taskbar`);
    onSuccess();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Install Web App</Text>
      <View style={styles.form}>
        <Text style={styles.label}>App Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., VS Code"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#999"
        />
        <Text style={styles.label}>Web URL</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., vscode.dev"
          value={url}
          onChangeText={setUrl}
          autoCapitalize="none"
          keyboardType="url"
          placeholderTextColor="#999"
        />
        <View style={styles.footer}>
          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onCancel}>
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.installButton]} onPress={handleInstall}>
            <Text style={[styles.buttonText, { color: '#fff' }]}>Install</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f7',
    flex: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
    color: '#1d1d1f',
  },
  form: {
    gap: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#86868b',
  },
  input: {
    height: 44,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d2d2d7',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#1d1d1f',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 20,
  },
  button: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#e8e8ed',
  },
  installButton: {
    backgroundColor: '#0071e3',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1d1d1f',
  },
});

export default AppInstaller;
