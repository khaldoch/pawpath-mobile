import React from 'react';
import { View, TouchableOpacity, Dimensions, Platform, Text, Image } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <Text
        style={{
          fontFamily: Platform.OS === 'ios' ? 'Quicksand, Helvetica' : 'Quicksand, sans-serif',
          fontWeight: '600',
          fontSize: 24,
          color: '#3D3D3D',
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        WELCOME TO
      </Text>
      
      <View style={{ marginBottom: 30 }}>
        <Image 
          source={require('../assets/logo.png')} 
          style={{ width: 200, height: 45, resizeMode: 'contain' }} 
        />
      </View>
      
      <Text
        style={{
          fontFamily: Platform.OS === 'ios' ? 'Quicksand, Helvetica' : 'Quicksand, sans-serif',
          fontWeight: '500',
          fontSize: 16,
          color: '#3D3D3D',
          textAlign: 'center',
          lineHeight: 24,
          marginBottom: 40,
        }}
      >
        Your ultimate companion for keeping your{"\n"}pet safe and healthy
      </Text>
      
      <TouchableOpacity
        style={{
          width: 310,
          height: 50,
          borderRadius: 25,
          backgroundColor: '#FF701F',
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#FF5B00',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 2,
        }}
        onPress={() => router.push('login')}
      >
        <Text
          style={{
            color: '#fff',
            fontFamily: Platform.OS === 'ios' ? 'Quicksand, Helvetica' : 'Quicksand, sans-serif',
            fontWeight: '600',
            fontSize: 16,
          }}
        >
          Get Started
        </Text>
      </TouchableOpacity>
    </View>
  );
} 