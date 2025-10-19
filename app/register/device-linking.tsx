import { View, Text, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../../store';

export default function DeviceLinkingScreen() {
  const router = useRouter();
  const { deviceLinkingData, setDeviceLinkingData, validateDeviceLinking, errors } = useRegistrationStore();

  const handleLinkDevice = () => {
    if (validateDeviceLinking()) {
      router.push('/register/device-linking-success');
    } else {
      Alert.alert('Validation Error', errors.deviceLinking || 'Please enter a valid device ID');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      {/* Main Card */}
      <View style={{ width: 390, height: 844, overflow: 'hidden', alignItems: 'center', position: 'relative' }}>
        {/* StatusBar (leave blank or use a static image if available) */}
        <View style={{ width: 390, height: 47 }} />
        {/* Logo and Titles */}
        <View style={{ marginTop: 30, alignItems: 'center', width: 350, gap: 12 }}>
          <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginBottom: 12 }} />
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '700', fontSize: 20, lineHeight: 32, color: '#3D3D3D', textAlign: 'center', letterSpacing: -0.408, width: 350 }}>
            Link your device
          </Text>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, lineHeight: 22, color: '#676767', textAlign: 'center', letterSpacing: -0.408, width: 350 }}>
            Enter your device ID to connect your GPS tracker.
          </Text>
        </View>
        {/* Illustration and circle */}
        <View style={{ width: 259, height: 259, marginTop: 30, alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {/* Device illustration only, bigger */}
          <Image source={require('../../assets/register/gps-removebg-preview.png')} style={{ width: 220, height: 220, resizeMode: 'contain' }} />
        </View>
        {/* Input Card */}
        <View style={{ position: 'absolute', left: 20, right: 20, top: 572, width: 350, height: 132, backgroundColor: '#fff', borderColor: '#EAECF0', borderWidth: 1, borderRadius: 8, shadowColor: '#101828', shadowOpacity: 0.03, shadowRadius: 8, padding: 0, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 310, gap: 6 }}>
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#344054', marginBottom: 2 }}>Device Id</Text>
            <View style={{ width: 310, height: 44, backgroundColor: '#fff', borderColor: '#D0D5DD', borderWidth: 1, borderRadius: 8, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}>
              <TextInput
                style={{ flex: 1, height: 44, fontFamily: 'Inter', fontWeight: '400', fontSize: 16, color: '#101828' }}
                value={deviceLinkingData.deviceId || ''}
                onChangeText={(text) => setDeviceLinkingData({ deviceId: text })}
                placeholder="Enter device id"
                placeholderTextColor="#9B9B9B"
                keyboardType="numeric"
              />
            </View>
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#344054', marginTop: 4 }}>
              Device Id on the back of your GPS tracker
            </Text>
          </View>
        </View>
        {/* Link Device Button */}
        <TouchableOpacity
          style={{ position: 'absolute', left: 40, right: 40, bottom: 50, width: 310, height: 40, backgroundColor: '#FF701F', borderRadius: 1000, justifyContent: 'center', alignItems: 'center' }}
          onPress={handleLinkDevice}
          activeOpacity={0.85}
        >
          <Text style={{ color: '#fff', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>Link Device</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 