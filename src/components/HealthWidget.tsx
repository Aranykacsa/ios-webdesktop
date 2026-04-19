import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ActivityIndicator, Platform } from 'react-native';
import AppleHealthKit, { HealthInputOptions, HealthValue } from 'react-native-health';

const HealthWidget = () => {
  const [steps, setSteps] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (Platform.OS === 'web') {
      setLoading(false);
      return;
    }

    const permissions = {
      permissions: {
        read: [AppleHealthKit.Constants.Permissions.Steps],
        write: [],
      },
    };

    AppleHealthKit.initHealthKit(permissions, (error) => {
      if (error) {
        console.log('[HealthKit] Error initializing:', error);
        setLoading(false);
        return;
      }
      fetchSteps();
    });
  }, []);

  const fetchSteps = () => {
    const options: HealthInputOptions = {
      date: new Date().toISOString(),
    };

    AppleHealthKit.getStepCount(options, (err, results: HealthValue) => {
      if (err) {
        console.log('[HealthKit] Error fetching steps:', err);
      } else {
        setSteps(results.value);
      }
      setLoading(false);
    });
  };

  if (loading) {
    return <ActivityIndicator size="small" color="#007AFF" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Today's Steps</Text>
      <Text style={styles.value}>{steps !== null ? steps.toLocaleString() : '--'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    color: '#86868b',
    fontWeight: '600',
    marginBottom: 4,
  },
  value: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1d1d1f',
  },
});

export default HealthWidget;
