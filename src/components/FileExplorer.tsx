import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import DocumentPicker, { DocumentPickerResponse } from 'react-native-document-picker';

const FileExplorer = () => {
  const [pickedFiles, setPickedFiles] = useState<DocumentPickerResponse[]>([]);

  const pickDocument = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Not Supported', 'File picking is only supported on native iOS');
      return;
    }
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      setPickedFiles(prev => [...prev, ...res]);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // User cancelled the picker
      } else {
        Alert.alert('Error', 'Failed to pick document');
        console.error(err);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.button} onPress={pickDocument}>
          <Text style={styles.buttonText}>Upload/Open File</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.fileList}>
        {pickedFiles.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No files selected</Text>
            <Text style={styles.emptySubtext}>Files from iCloud or local storage will appear here</Text>
          </View>
        ) : (
          pickedFiles.map((file, index) => (
            <View key={index} style={styles.fileItem}>
              <Text style={styles.fileName}>{file.name}</Text>
              <Text style={styles.fileInfo}>{(file.size ? (file.size / 1024).toFixed(2) : 0)} KB • {file.type}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  fileList: {
    flex: 1,
  },
  fileItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  fileName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  fileInfo: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ccc',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ddd',
    textAlign: 'center',
    marginTop: 8,
  },
});

export default FileExplorer;
