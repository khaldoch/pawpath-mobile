import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../../store';

export default function SuccessScreen() {
  const router = useRouter();
  const { getCompleteRegistrationData, resetStore } = useRegistrationStore();

  const handleGoToDashboard = () => {
    // Get all collected data
    const completeData = getCompleteRegistrationData();
    
    // Log all the information
    console.log('=== COMPLETE REGISTRATION DATA ===');
    console.log('User Data:', {
      email: completeData?.email,
      password: completeData?.password ? '[HIDDEN]' : undefined,
    });
    console.log('Device Data:', {
      hasDevice: completeData?.hasDevice,
      deviceId: completeData?.deviceId,
    });
    console.log('Pet Data:', {
      petImage: completeData?.petImage,
      petName: completeData?.petName,
      gender: completeData?.gender,
      breed: completeData?.breed,
      dateOfBirth: completeData?.dateOfBirth,
      weight: completeData?.weight,
    });
    console.log('=== END REGISTRATION DATA ===');
    
    // Reset the store
    resetStore();
    
    // Navigate to dashboard
    router.replace('/dashboard');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 30, overflow: 'hidden', alignItems: 'center' }}>
      {/* StatusBar */}
      <View style={{ width: '100%', height: 47 }} />
      {/* Centered Content */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        {/* Success Illustration */}
        <View style={{ marginBottom: 32 }}>
          {/* Replace with your actual success illustration asset if available */}
          <Image source={require('../../assets/register/check.png')} style={{ width: 150, height: 150, resizeMode: 'contain' }} />
        </View>
        {/* Title */}
        <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#3D3D3D', textAlign: 'center', marginBottom: 8 }}>
          Add your pet successfully!
        </Text>
        {/* Subtitle */}
        <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, color: '#676767', textAlign: 'center', marginBottom: 32 }}>
          Immediately track your pet anywhere
        </Text>
        {/* Go to Dashboard Button */}
        <TouchableOpacity
          style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 12, gap: 18, width: 149, height: 38, backgroundColor: '#fff', borderColor: '#E5E5E5', borderWidth: 1, borderRadius: 1000 }}
          onPress={handleGoToDashboard}
          activeOpacity={0.85}
        >
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, lineHeight: 22, letterSpacing: -0.408, color: '#3D3D3D' }}>Go to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 