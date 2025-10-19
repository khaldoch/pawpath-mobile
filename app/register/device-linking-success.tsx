import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function DeviceLinkingSuccessScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      {/* Main Card */}
      <View style={{ width: 390, height: 844, overflow: 'hidden', alignItems: 'center', position: 'relative', backgroundColor: '#fff' }}>
        {/* StatusBar (leave blank or use a static image if available) */}
        <View style={{ width: 390, height: 47 }} />
        {/* Logo at the top */}
        <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginTop: 30, marginBottom: 0 }} />
        {/* Centered Content */}
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
          <Image source={require('../../assets/register/check.png')} style={{ width: 150, height: 150, resizeMode: 'contain', marginBottom: 32, marginTop: 24 }} />
          <View style={{ alignItems: 'center', marginBottom: 0 }}>
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#3D3D3D', textAlign: 'center', letterSpacing: -0.408, marginBottom: 9 }}>
              Device linked successfully!
            </Text>
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, color: '#676767', textAlign: 'center', letterSpacing: -0.408 }}>
              Let's set up your pet's profile
            </Text>
          </View>
        </View>
        {/* Next Button */}
        <TouchableOpacity
          style={{ position: 'absolute', left: 40, right: 40, bottom: 50, width: 310, height: 40, backgroundColor: '#FF701F', borderRadius: 1000, justifyContent: 'center', alignItems: 'center' }}
          onPress={() => router.push('/register/pet-type')}
          activeOpacity={0.85}
        >
          <Text style={{ color: '#fff', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 