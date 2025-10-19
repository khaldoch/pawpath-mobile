import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../../store';

export default function DeviceSetupScreen() {
  const router = useRouter();
  const { deviceSetupData, setDeviceSetupData, validateDeviceSetup, errors } = useRegistrationStore();

  const handleDeviceChoice = (hasDevice: boolean) => {
    setDeviceSetupData({ hasDevice });
    
    if (validateDeviceSetup()) {
      if (hasDevice) {
        router.push('/register/device-linking');
      } else {
        // TODO: Handle case when user doesn't have a device
        router.push('/register/pet-data');
      }
    } else {
      Alert.alert('Validation Error', errors.deviceSetup || 'Please make a selection');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      {/* Main Card */}
      <View style={{ width: 390, height: 844, overflow: 'hidden', alignItems: 'center', position: 'relative' }}>
        {/* StatusBar (leave blank or use a static image if available) */}
        {/* <Image source={require('../../assets/register/statusbar.png')} style={{ width: 390, height: 47, position: 'absolute', top: 0, left: 0, zIndex: 10 }} resizeMode="cover" /> */}
        <View style={{ width: 390, height: 47 }} />
        {/* Logo and Title */}
        <View style={{ marginTop: 30, alignItems: 'center', width: 350, height: 138, gap: 40 }}>
          <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginBottom: 24 }} />
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '700', fontSize: 20, lineHeight: 32, color: '#3D3D3D', textAlign: 'center', letterSpacing: -0.408, width: 350 }}>
            Do you have a GPS tracking device for your pet?
          </Text>
        </View>
        {/* Illustration */}
        <Image
          source={require('../../assets/register/casual-life-3d-man-sitting-with-dog-and-cup-of-coffee.png')}
          style={{ width: 280, height: 307, marginTop: 40, marginBottom: 40 }}
          resizeMode="contain"
        />
        {/* Buttons */}
        <View style={{ position: 'absolute', left: 40, right: 40, bottom: 50, width: 310, gap: 10 }}>
          <TouchableOpacity
            style={{ backgroundColor: '#FF701F', borderRadius: 1000, height: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 10 }}
            onPress={() => handleDeviceChoice(true)}
            activeOpacity={0.85}
          >
            <Text style={{ color: '#fff', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>Yes, I have a device</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ backgroundColor: '#fff', borderColor: '#E5E5E5', borderWidth: 1, borderRadius: 1000, height: 40, justifyContent: 'center', alignItems: 'center' }}
            onPress={() => handleDeviceChoice(false)}
            activeOpacity={0.85}
          >
            <Text style={{ color: '#3D3D3D', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>No, I need one</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
} 