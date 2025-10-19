import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function GeofenceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Geofence</Text>
      <Text style={styles.subtitle}>Set up safe zones for your pet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#292d32',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Quicksand',
    color: '#666',
  },
}); 