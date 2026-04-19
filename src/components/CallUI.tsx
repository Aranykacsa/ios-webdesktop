import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Platform } from 'react-native';
import RNCallKeep from 'react-native-callkeep';

const CallUI = () => {
  const [currentCall, setCurrentCall] = useState<{ handle: string; name: string } | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const options = {
      ios: {
        appName: 'iOSDesktop',
      },
      android: {
        alertTitle: 'Permissions required',
        alertDescription: 'This application needs to access your phone accounts',
        cancelButton: 'Cancel',
        okButton: 'ok',
        imageName: 'phone_account_icon',
      },
    };

    RNCallKeep.setup(options).then(accepted => {
        // ...
    });

    RNCallKeep.addEventListener('didReceiveStartCallAction', ({ handle }) => {
        setCurrentCall({ handle, name: 'Outgoing Call' });
    });

    return () => {
      // Cleanup listeners if needed
    };
  }, []);

  if (!currentCall) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.callerName}>{currentCall.name}</Text>
      <Text style={styles.callerHandle}>{currentCall.handle}</Text>
      <View style={styles.controls}>
        <TouchableOpacity style={[styles.button, styles.endButton]} onPress={() => RNCallKeep.endAllCalls()}>
          <Text style={styles.buttonText}>End Call</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  callerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1d1d1f',
  },
  callerHandle: {
    fontSize: 14,
    color: '#86868b',
    marginTop: 4,
  },
  controls: {
    marginTop: 20,
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  endButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default CallUI;
