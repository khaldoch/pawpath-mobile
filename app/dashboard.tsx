import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Home, MapPin } from 'lucide-react-native';

export default function DashboardScreen() {
  const router = useRouter();

  const handleGoToHome = () => {
    router.push('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Welcome to PawPath!</Text>
      <Text style={styles.message}>
        Your registration is complete. Check the console for all collected data.
      </Text>
      
      <TouchableOpacity style={styles.button} onPress={handleGoToHome}>
        <View style={styles.buttonContent}>
          <Home size={20} color="#fff" />
          <Text style={styles.buttonText}>Go to Home & Map</Text>
          <MapPin size={20} color="#fff" />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Quicksand',
    fontWeight: '700',
    color: '#3D3D3D',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#FF701F',
    marginBottom: 24,
  },
  message: {
    fontSize: 16,
    fontFamily: 'Quicksand',
    fontWeight: '500',
    color: '#676767',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#FF701F',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#fff',
  },
}); 